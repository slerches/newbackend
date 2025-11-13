// For more information about this file see https://dove.feathersjs.com/guides/cli/channels.html
import type { RealTimeConnection, Params } from '@feathersjs/feathers'
import type { AuthenticationResult } from '@feathersjs/authentication'
import '@feathersjs/transport-commons'
import type { Application, HookContext } from './declarations'
import { logger } from './logger'

export const channels = (app: Application) => {
  logger.warn(
    'Publishing all events to all authenticated users. See `channels.ts` and https://dove.feathersjs.com/api/channels.html for more information.'
  )

  app.on('connection', (connection: RealTimeConnection) => {
    // On a new real-time connection, add it to the anonymous channel
    app.channel('anonymous').join(connection)
  })

  app.on('login', (authResult: AuthenticationResult, { connection }: Params) => {
    // connection can be undefined if there is no
    // real-time connection, e.g. when logging in via REST
    if (connection) {
      // The connection is no longer anonymous, remove it
      app.channel('anonymous').leave(connection)

      // Add it to the authenticated user channel
      // app.channel('authenticated').join(connection)

      app.channel(`user/${authResult.user.id}`).join(connection)
      if (authResult.user?.agentgroupname?.length > 0) {
        app.channel(authResult.user.agentgroupname).join(connection)
      }
    }
  })

  // eslint-disable-next-line no-unused-vars
  app.publish(async (data: any, context: HookContext) => {
    console.log(data)
    if (data?.agentGroup) {
      const id = data.user_id
      const agentGroup = data.agentGroup
      if (app.channel(data.agentGroup).length === 0) {
        const response = { agentGroup: data.agentGroup, noagent: true };
        context.dispatch = response;
        return app.channel(`user/${id}`)
      }
      if (data.state === 'init') {
        const response = { ...data, agents_available: true }
        context.dispatch = response;
        const apr = await app.service('calllogs').create(data)
        return [
          app.channel(`user/${id}`),
          app.channel(agentGroup)
        ]
      } else if (data.state === 'requestcall') {
        return app.channel(`user/${data.user_id}`)
      }
      return app.channel(agentGroup)
    }

    if (data.state === 'acquireuser') {
      app.channel(data.alertAgents)
    }
    if (data.state === 'joinsession') {
      return app.channel(`user/${data.user_id}`)
    }
    if (data?.agent_id) {
      if (data.state === 'forwardcall_accept_temporal') {
        return [
          app.channel(`user/${data.client_id}`),
          app.channel(`user/${data.agent_id}`)
        ]
      }
      return app.channel(`user/${data.agent_id}`)
    }
    if (data?.user_id) {
      return app.channel(`user/${data.user_id}`)
    }
    return app.channel('anonymous')
  })

  app.on('disconnect', async connection => {
    //@ts-ignore
    // console.log('Disconnection ABI connection.user', connection.user)
    //@ts-ignore
    const user = connection.user
    //@ts-ignore
    const rs = await app.service('users').get(user.id)
    //@ts-ignore
    // console.log('connection.user.id', user, rs.peer)
    // console.log('connection.user.id', rs)
    // return app.channel(`user/${rs.peer}`).send({ state: 'disconnection', user_id: rs.id })
    return app.channel().send({ state: 'disconnection', user_id: rs.id })
  })
}
