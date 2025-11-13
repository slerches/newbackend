// For more information about this file see https://dove.feathersjs.com/guides/cli/service.class.html#custom-services
import type { Id, NullableId, Params, ServiceInterface } from '@feathersjs/feathers'

import type { Application } from '../../declarations'

type Initiatecall = any
type InitiatecallData = any
type InitiatecallPatch = any
type InitiatecallQuery = any

export type { Initiatecall, InitiatecallData, InitiatecallPatch, InitiatecallQuery }

export interface InitiatecallServiceOptions {
  app: Application
}

export interface InitiatecallParams extends Params<InitiatecallQuery> {}

// This is a skeleton for a custom service class. Remove or add the methods you need here
export class InitiatecallService<ServiceParams extends InitiatecallParams = InitiatecallParams>
  implements ServiceInterface<Initiatecall, InitiatecallData, ServiceParams, InitiatecallPatch>
{
  constructor(public options: InitiatecallServiceOptions) {}

  async find(_params?: ServiceParams): Promise<Initiatecall[]> {
    return []
  }

  async get(id: Id, _params?: ServiceParams): Promise<Initiatecall> {
    return {
      id: 0,
      text: `A new message with ID: ${id}!`
    }
  }

  async create(data: InitiatecallData, params?: ServiceParams): Promise<Initiatecall>
  async create(data: InitiatecallData[], params?: ServiceParams): Promise<Initiatecall[]>
  async create(
    data: InitiatecallData | InitiatecallData[],
    params?: ServiceParams
  ): Promise<Initiatecall | Initiatecall[]> {
    if (Array.isArray(data)) {
      return Promise.all(data.map((current) => this.create(current, params)))
    }

    return {
      id: 0,
      ...data
    }
  }

  // This method has to be added to the 'methods' option to make it available to clients
  async update(id: NullableId, data: InitiatecallData, _params?: ServiceParams): Promise<Initiatecall> {
    return {
      id: 0,
      ...data
    }
  }

  async patch(id: NullableId, data: InitiatecallPatch, _params?: ServiceParams): Promise<Initiatecall> {
    return {
      id: 0,
      text: `Fallback for ${id}`,
      ...data
    }
  }

  async remove(id: NullableId, _params?: ServiceParams): Promise<Initiatecall> {
    return {
      id: 0,
      text: 'removed'
    }
  }
}

export const getOptions = (app: Application) => {
  return { app }
}
