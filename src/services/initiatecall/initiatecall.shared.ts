// For more information about this file see https://dove.feathersjs.com/guides/cli/service.shared.html
import type { Params } from '@feathersjs/feathers'
import type { ClientApplication } from '../../client'
import type {
  Initiatecall,
  InitiatecallData,
  InitiatecallPatch,
  InitiatecallQuery,
  InitiatecallService
} from './initiatecall.class'

export type { Initiatecall, InitiatecallData, InitiatecallPatch, InitiatecallQuery }

export type InitiatecallClientService = Pick<
  InitiatecallService<Params<InitiatecallQuery>>,
  (typeof initiatecallMethods)[number]
>

export const initiatecallPath = 'initiatecall'

export const initiatecallMethods: Array<keyof InitiatecallService> = [
  'find',
  'get',
  'create',
  'patch',
  'remove'
]

export const initiatecallClient = (client: ClientApplication) => {
  const connection = client.get('connection')

  client.use(initiatecallPath, connection.service(initiatecallPath), {
    methods: initiatecallMethods
  })
}

// Add this service to the client service type index
declare module '../../client' {
  interface ServiceTypes {
    [initiatecallPath]: InitiatecallClientService
  }
}
