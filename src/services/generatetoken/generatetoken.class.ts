// For more information about this file see https://dove.feathersjs.com/guides/cli/service.class.html#custom-services
import type { Id, NullableId, Params, ServiceInterface } from '@feathersjs/feathers'

import type { Application } from '../../declarations'

type Generatetoken = any
type GeneratetokenData = any
type GeneratetokenPatch = any
type GeneratetokenQuery = any

export type { Generatetoken, GeneratetokenData, GeneratetokenPatch, GeneratetokenQuery }

export interface GeneratetokenServiceOptions {
  app: Application
}

export interface GeneratetokenParams extends Params<GeneratetokenQuery> {}

// This is a skeleton for a custom service class. Remove or add the methods you need here
export class GeneratetokenService<ServiceParams extends GeneratetokenParams = GeneratetokenParams>
  implements ServiceInterface<Generatetoken, GeneratetokenData, ServiceParams, GeneratetokenPatch>
{
  constructor(public options: GeneratetokenServiceOptions) {}

  async find(_params?: ServiceParams): Promise<Generatetoken[]> {
    return []
  }

  async get(id: Id, _params?: ServiceParams): Promise<Generatetoken> {
    return {
      id: 0,
      text: `A new message with ID: ${id}!`
    }
  }

  async create(data: GeneratetokenData, params?: ServiceParams): Promise<Generatetoken>
  async create(data: GeneratetokenData[], params?: ServiceParams): Promise<Generatetoken[]>
  async create(
    data: GeneratetokenData | GeneratetokenData[],
    params?: ServiceParams
  ): Promise<Generatetoken | Generatetoken[]> {
    if (Array.isArray(data)) {
      return Promise.all(data.map((current) => this.create(current, params)))
    }

    return {
      id: 0,
      ...data
    }
  }

  // This method has to be added to the 'methods' option to make it available to clients
  async update(id: NullableId, data: GeneratetokenData, _params?: ServiceParams): Promise<Generatetoken> {
    return {
      id: 0,
      ...data
    }
  }

  async patch(id: NullableId, data: GeneratetokenPatch, _params?: ServiceParams): Promise<Generatetoken> {
    return {
      id: 0,
      text: `Fallback for ${id}`,
      ...data
    }
  }

  async remove(id: NullableId, _params?: ServiceParams): Promise<Generatetoken> {
    return {
      id: 0,
      text: 'removed'
    }
  }
}

export const getOptions = (app: Application) => {
  return { app }
}
