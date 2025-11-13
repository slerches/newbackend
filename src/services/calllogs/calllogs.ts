// For more information about this file see https://dove.feathersjs.com/guides/cli/service.html
import { authenticate } from '@feathersjs/authentication'

import { hooks as schemaHooks } from '@feathersjs/schema'

import {
  calllogsDataValidator,
  calllogsPatchValidator,
  calllogsQueryValidator,
  calllogsResolver,
  calllogsExternalResolver,
  calllogsDataResolver,
  calllogsPatchResolver,
  calllogsQueryResolver
} from './calllogs.schema'

import type { Application } from '../../declarations'
import { CalllogsService, getOptions } from './calllogs.class'
import { calllogsPath, calllogsMethods } from './calllogs.shared'
import { query } from 'winston'

export * from './calllogs.class'
export * from './calllogs.schema'

// A configure function that registers the service and its hooks via `app.configure`
export const calllogs = (app: Application) => {
  // Register our service on the Feathers application
  app.use(calllogsPath, new CalllogsService(getOptions(app)), {
    // A list of all methods this service exposes externally
    methods: calllogsMethods,
    // You can add additional custom events to be sent to clients here
    events: []
  })
  // Initialize hooks
  app.service(calllogsPath).hooks({
    around: {
      all: [
        authenticate('jwt'),
        schemaHooks.resolveExternal(calllogsExternalResolver),
        schemaHooks.resolveResult(calllogsResolver)
      ]
    },
    before: {
      all: [
        schemaHooks.validateQuery(calllogsQueryValidator),
        schemaHooks.resolveQuery(calllogsQueryResolver)
      ],
      find: [],
      get: [],
      create: [
        schemaHooks.validateData(calllogsDataValidator),
        schemaHooks.resolveData(calllogsDataResolver),
        async (ctx) => {
          const data: any = ctx.data
          data.servicegroup = data.agentGroup
          data.starttime = Date.now().toString()
          data.client_id = data.user_id
          data.callername = data.clientname
          data.anonymous = data.clientname.includes('anonymous') ? 1 : 0

          delete data['id']
          delete data['state']
          delete data['user_id']
          delete data['agentGroup']
          delete data['clientname']
          delete data['isVideo']
          delete data['data']
          delete data['customer']
          delete data['number']
          delete data['email']
          delete data['state']
        }
      ],
      patch: [
        schemaHooks.validateData(calllogsPatchValidator),
        schemaHooks.resolveData(calllogsPatchResolver),
        async (ctx) => {
          const { app } = ctx;
          if (ctx.arguments[1]?.callid) {
            const rs: any = await app.service('calllogs').find({ query: { callid: ctx.arguments[1].callid } })
            console.log("Results", rs)
            ctx.arguments[0] = rs.data[0].id
          }
        }
      ],
      remove: []
    },
    after: {
      all: []
    },
    error: {
      all: []
    }
  })
}

// Add this service to the service type index
declare module '../../declarations' {
  interface ServiceTypes {
    [calllogsPath]: CalllogsService
  }
}


// pro
// enterprise
// online