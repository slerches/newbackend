// For more information about this file see https://dove.feathersjs.com/guides/cli/service.shared.html
import type { Params } from '@feathersjs/feathers'
import type { ClientApplication } from '../../client'
import type { Initcall, InitcallData, InitcallPatch, InitcallQuery, InitcallService } from './initcall.class'

export type { Initcall, InitcallData, InitcallPatch, InitcallQuery }

export type InitcallClientService = Pick<
  InitcallService<Params<InitcallQuery>>,
  (typeof initcallMethods)[number]
>

export const initcallPath = 'initcall'

export const initcallMethods: Array<keyof InitcallService> = ['find', 'get', 'create', 'patch', 'remove']

export const initcallClient = (client: ClientApplication) => {
  const connection = client.get('connection')

  client.use(initcallPath, connection.service(initcallPath), {
    methods: initcallMethods
  })
}

// Add this service to the client service type index
declare module '../../client' {
  interface ServiceTypes {
    [initcallPath]: InitcallClientService
  }
}
