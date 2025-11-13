// For more information about this file see https://dove.feathersjs.com/guides/cli/service.class.html#database-services
import type { Params } from '@feathersjs/feathers'
import { KnexService } from '@feathersjs/knex'
import type { KnexAdapterParams, KnexAdapterOptions } from '@feathersjs/knex'

import type { Application } from '../../declarations'
import type { Tickets, TicketsData, TicketsPatch, TicketsQuery } from './tickets.schema'

export type { Tickets, TicketsData, TicketsPatch, TicketsQuery }

export interface TicketsParams extends KnexAdapterParams<TicketsQuery> {}

// By default calls the standard Knex adapter service methods but can be customized with your own functionality.
export class TicketsService<ServiceParams extends Params = TicketsParams> extends KnexService<
  Tickets,
  TicketsData,
  TicketsParams,
  TicketsPatch
> {}

export const getOptions = (app: Application): KnexAdapterOptions => {
  return {
    paginate: app.get('paginate'),
    Model: app.get('postgresqlClient'),
    name: 'tickets'
  }
}
