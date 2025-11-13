// For more information about this file see https://dove.feathersjs.com/guides/cli/service.shared.html
import type { Params } from '@feathersjs/feathers'
import type { ClientApplication } from '../../client'
import type {
  Generatetoken,
  GeneratetokenData,
  GeneratetokenPatch,
  GeneratetokenQuery,
  GeneratetokenService
} from './generatetoken.class'

export type { Generatetoken, GeneratetokenData, GeneratetokenPatch, GeneratetokenQuery }

export type GeneratetokenClientService = Pick<
  GeneratetokenService<Params<GeneratetokenQuery>>,
  (typeof generatetokenMethods)[number]
>

export const generatetokenPath = 'generatetoken'

export const generatetokenMethods: Array<keyof GeneratetokenService> = [
  'find',
  'get',
  'create',
  'patch',
  'remove'
]

export const generatetokenClient = (client: ClientApplication) => {
  const connection = client.get('connection')

  client.use(generatetokenPath, connection.service(generatetokenPath), {
    methods: generatetokenMethods
  })
}

// Add this service to the client service type index
declare module '../../client' {
  interface ServiceTypes {
    [generatetokenPath]: GeneratetokenClientService
  }
}
