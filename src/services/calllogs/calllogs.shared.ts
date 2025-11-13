// For more information about this file see https://dove.feathersjs.com/guides/cli/service.shared.html
import type { Params } from '@feathersjs/feathers'
import type { ClientApplication } from '../../client'
import type { Calllogs, CalllogsData, CalllogsPatch, CalllogsQuery, CalllogsService } from './calllogs.class'

export type { Calllogs, CalllogsData, CalllogsPatch, CalllogsQuery }

export type CalllogsClientService = Pick<
  CalllogsService<Params<CalllogsQuery>>,
  (typeof calllogsMethods)[number]
>

export const calllogsPath = 'calllogs'

export const calllogsMethods: Array<keyof CalllogsService> = ['find', 'get', 'create', 'patch', 'remove']

export const calllogsClient = (client: ClientApplication) => {
  const connection = client.get('connection')

  client.use(calllogsPath, connection.service(calllogsPath), {
    methods: calllogsMethods
  })
}

// Add this service to the client service type index
declare module '../../client' {
  interface ServiceTypes {
    [calllogsPath]: CalllogsClientService
  }
}
