// For more information about this file see https://dove.feathersjs.com/guides/cli/service.shared.html
import type { Params } from '@feathersjs/feathers'
import type { ClientApplication } from '../../client'
import type { Generic, GenericData, GenericPatch, GenericQuery, GenericService } from './generic.class'

export type { Generic, GenericData, GenericPatch, GenericQuery }

export type GenericClientService = Pick<GenericService<Params<GenericQuery>>, (typeof genericMethods)[number]>

export const genericPath = 'generic'

export const genericMethods: Array<keyof GenericService> = ['find', 'get', 'create', 'patch', 'remove']

export const genericClient = (client: ClientApplication) => {
  const connection = client.get('connection')

  client.use(genericPath, connection.service(genericPath), {
    methods: genericMethods
  })
}

// Add this service to the client service type index
declare module '../../client' {
  interface ServiceTypes {
    [genericPath]: GenericClientService
  }
}
