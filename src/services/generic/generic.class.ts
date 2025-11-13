// For more information about this file see https://dove.feathersjs.com/guides/cli/service.class.html#custom-services
import type { Id, NullableId, Params, ServiceInterface } from '@feathersjs/feathers'

import type { Application } from '../../declarations'

type Generic = any
type GenericData = any
type GenericPatch = any
type GenericQuery = any

export type { Generic, GenericData, GenericPatch, GenericQuery }

export interface GenericServiceOptions {
  app: Application
}

export interface GenericParams extends Params<GenericQuery> {}

// This is a skeleton for a custom service class. Remove or add the methods you need here
export class GenericService<ServiceParams extends GenericParams = GenericParams>
  implements ServiceInterface<Generic, GenericData, ServiceParams, GenericPatch>
{
  constructor(public options: GenericServiceOptions) {}

  async find(_params?: ServiceParams): Promise<Generic[]> {
    return []
  }

  async get(id: Id, _params?: ServiceParams): Promise<Generic> {
    return {
      id: 0,
      text: `A new message with ID: ${id}!`
    }
  }

  async create(data: GenericData, params?: ServiceParams): Promise<Generic>
  async create(data: GenericData[], params?: ServiceParams): Promise<Generic[]>
  async create(data: GenericData | GenericData[], params?: ServiceParams): Promise<Generic | Generic[]> {
    if (Array.isArray(data)) {
      return Promise.all(data.map(current => this.create(current, params)))
    }

    return {
      id: 0,
      ...data
    }
  }

  // This method has to be added to the 'methods' option to make it available to clients
  async update(id: NullableId, data: GenericData, _params?: ServiceParams): Promise<Generic> {
    return {
      id: 0,
      ...data
    }
  }

  async patch(id: NullableId, data: GenericPatch, _params?: ServiceParams): Promise<Generic> {
    return {
      id: 0,
      text: `Fallback for ${id}`,
      ...data
    }
  }

  async remove(id: NullableId, _params?: ServiceParams): Promise<Generic> {
    return {
      id: 0,
      text: 'removed'
    }
  }
}

export const getOptions = (app: Application) => {
  return { app }
}
