// For more information about this file see https://dove.feathersjs.com/guides/cli/service.class.html#custom-services
import type { Id, NullableId, Params, ServiceInterface } from '@feathersjs/feathers'

import type { Application } from '../../declarations'

type Ticketscomplains = any
type TicketscomplainsData = any
type TicketscomplainsPatch = any
type TicketscomplainsQuery = any

export type { Ticketscomplains, TicketscomplainsData, TicketscomplainsPatch, TicketscomplainsQuery }

export interface TicketscomplainsServiceOptions {
  app: Application
}

export interface TicketscomplainsParams extends Params<TicketscomplainsQuery> {}

// This is a skeleton for a custom service class. Remove or add the methods you need here
export class TicketscomplainsService<ServiceParams extends TicketscomplainsParams = TicketscomplainsParams>
  implements ServiceInterface<Ticketscomplains, TicketscomplainsData, ServiceParams, TicketscomplainsPatch>
{
  constructor(public options: TicketscomplainsServiceOptions) {}

  async find(_params?: ServiceParams): Promise<Ticketscomplains[]> {
    return []
  }

  async get(id: Id, _params?: ServiceParams): Promise<Ticketscomplains> {
    return {
      id: 0,
      text: `A new message with ID: ${id}!`
    }
  }

  async create(data: TicketscomplainsData, params?: ServiceParams): Promise<Ticketscomplains>
  async create(data: TicketscomplainsData[], params?: ServiceParams): Promise<Ticketscomplains[]>
  async create(
    data: TicketscomplainsData | TicketscomplainsData[],
    params?: ServiceParams
  ): Promise<Ticketscomplains | Ticketscomplains[]> {
    if (Array.isArray(data)) {
      return Promise.all(data.map(current => this.create(current, params)))
    }

    return {
      id: 0,
      ...data
    }
  }

  // This method has to be added to the 'methods' option to make it available to clients
  async update(
    id: NullableId,
    data: TicketscomplainsData,
    _params?: ServiceParams
  ): Promise<Ticketscomplains> {
    return {
      id: 0,
      ...data
    }
  }

  async patch(
    id: NullableId,
    data: TicketscomplainsPatch,
    _params?: ServiceParams
  ): Promise<Ticketscomplains> {
    return {
      id: 0,
      text: `Fallback for ${id}`,
      ...data
    }
  }

  async remove(id: NullableId, _params?: ServiceParams): Promise<Ticketscomplains> {
    return {
      id: 0,
      text: 'removed'
    }
  }
}

export const getOptions = (app: Application) => {
  return { app }
}
