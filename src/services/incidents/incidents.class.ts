// For more information about this file see https://dove.feathersjs.com/guides/cli/service.class.html#custom-services
import type { Id, NullableId, Params, ServiceInterface } from '@feathersjs/feathers'

import type { Application } from '../../declarations'
import type { Incidents, IncidentsData, IncidentsPatch, IncidentsQuery } from './incidents.schema'

export type { Incidents, IncidentsData, IncidentsPatch, IncidentsQuery }

export interface IncidentsServiceOptions {
  app: Application
}

export interface IncidentsParams extends Params<IncidentsQuery> { }

// This is a skeleton for a custom service class. Remove or add the methods you need here
export class IncidentsService<ServiceParams extends IncidentsParams = IncidentsParams>
  implements ServiceInterface<Incidents, IncidentsData, ServiceParams, IncidentsPatch> {
  constructor(public options: IncidentsServiceOptions) { }

  async find(_params?: ServiceParams): Promise<Incidents[]> {
    return []
  }

  async get(id: Id, _params?: ServiceParams): Promise<Incidents> {
    return {
      id: 0,
      userId: Number(id)
    }
  }

  async create(data: IncidentsData, params?: ServiceParams): Promise<Incidents>
  async create(data: IncidentsData[], params?: ServiceParams): Promise<Incidents[]>
  async create(
    data: IncidentsData | IncidentsData[],
    params?: ServiceParams
  ): Promise<Incidents | Incidents[]> {
    if (Array.isArray(data)) {
      return Promise.all(data.map(current => this.create(current, params)))
    }

    return {
      id: 0,
      ...data
    }
  }

  // This method has to be added to the 'methods' option to make it available to clients
  async update(id: NullableId, data: IncidentsData, _params?: ServiceParams): Promise<Incidents> {
    return {
      id: 0,
      ...data
    }
  }

  async patch(id: NullableId, data: IncidentsPatch, _params?: ServiceParams): Promise<Incidents> {
    return {
      id: 0,
      userId: Number(id),
      ...data
    }
  }

  async remove(id: NullableId, _params?: ServiceParams): Promise<Incidents> {
    return {
      id: 0,
      userId: 0
    }
  }
}

export const getOptions = (app: Application) => {
  return { app }
}
