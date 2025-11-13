// For more information about this file see https://dove.feathersjs.com/guides/cli/service.shared.html
import type { Params } from '@feathersjs/feathers'
import type { ClientApplication } from '../../client'
import type {
  Ticketscomplains,
  TicketscomplainsData,
  TicketscomplainsPatch,
  TicketscomplainsQuery,
  TicketscomplainsService
} from './ticketscomplains.class'

export type { Ticketscomplains, TicketscomplainsData, TicketscomplainsPatch, TicketscomplainsQuery }

export type TicketscomplainsClientService = Pick<
  TicketscomplainsService<Params<TicketscomplainsQuery>>,
  (typeof ticketscomplainsMethods)[number]
>

export const ticketscomplainsPath = 'ticketscomplains'

export const ticketscomplainsMethods: Array<keyof TicketscomplainsService> = [
  'find',
  'get',
  'create',
  'patch',
  'remove'
]

export const ticketscomplainsClient = (client: ClientApplication) => {
  const connection = client.get('connection')

  client.use(ticketscomplainsPath, connection.service(ticketscomplainsPath), {
    methods: ticketscomplainsMethods
  })
}

// Add this service to the client service type index
declare module '../../client' {
  interface ServiceTypes {
    [ticketscomplainsPath]: TicketscomplainsClientService
  }
}
