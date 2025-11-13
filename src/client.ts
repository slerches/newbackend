// For more information about this file see https://dove.feathersjs.com/guides/cli/client.html
import { feathers } from '@feathersjs/feathers'
import type { TransportConnection, Application } from '@feathersjs/feathers'
import authenticationClient from '@feathersjs/authentication-client'
import type { AuthenticationClientOptions } from '@feathersjs/authentication-client'

import { ticketsClient } from './services/tickets/tickets.shared'
export type { Tickets, TicketsData, TicketsQuery, TicketsPatch } from './services/tickets/tickets.shared'

import { calllogsClient } from './services/calllogs/calllogs.shared'
export type {
  Calllogs,
  CalllogsData,
  CalllogsQuery,
  CalllogsPatch
} from './services/calllogs/calllogs.shared'

import { genericClient } from './services/generic/generic.shared'
export type { Generic, GenericData, GenericQuery, GenericPatch } from './services/generic/generic.shared'

import { ticketscomplainsClient } from './services/ticketscomplains/ticketscomplains.shared'
export type {
  Ticketscomplains,
  TicketscomplainsData,
  TicketscomplainsQuery,
  TicketscomplainsPatch
} from './services/ticketscomplains/ticketscomplains.shared'

import { incidentsClient } from './services/incidents/incidents.shared'
export type {
  Incidents,
  IncidentsData,
  IncidentsQuery,
  IncidentsPatch
} from './services/incidents/incidents.shared'

import { initiatecallClient } from './services/initiatecall/initiatecall.shared'
export type {
  Initiatecall,
  InitiatecallData,
  InitiatecallQuery,
  InitiatecallPatch
} from './services/initiatecall/initiatecall.shared'

import { generatetokenClient } from './services/generatetoken/generatetoken.shared'
export type {
  Generatetoken,
  GeneratetokenData,
  GeneratetokenQuery,
  GeneratetokenPatch
} from './services/generatetoken/generatetoken.shared'

import { testcallClient } from './services/testcall/testcall.shared'
export type {
  Testcall,
  TestcallData,
  TestcallQuery,
  TestcallPatch
} from './services/testcall/testcall.shared'

import { initcallClient } from './services/initcall/initcall.shared'
export type {
  Initcall,
  InitcallData,
  InitcallQuery,
  InitcallPatch
} from './services/initcall/initcall.shared'

import { registerClient } from './services/register/register.shared'
export type {
  Register,
  RegisterData,
  RegisterQuery,
  RegisterPatch
} from './services/register/register.shared'

import { userClient } from './services/users/users.shared'
export type { User, UserData, UserQuery, UserPatch } from './services/users/users.shared'

export interface Configuration {
  connection: TransportConnection<ServiceTypes>
}

export interface ServiceTypes {}

export type ClientApplication = Application<ServiceTypes, Configuration>

/**
 * Returns a typed client for the backend app.
 *
 * @param connection The REST or Socket.io Feathers client connection
 * @param authenticationOptions Additional settings for the authentication client
 * @see https://dove.feathersjs.com/api/client.html
 * @returns The Feathers client application
 */
export const createClient = <Configuration = any,>(
  connection: TransportConnection<ServiceTypes>,
  authenticationOptions: Partial<AuthenticationClientOptions> = {}
) => {
  const client: ClientApplication = feathers()

  client.configure(connection)
  client.configure(authenticationClient(authenticationOptions))
  client.set('connection', connection)

  client.configure(userClient)
  client.configure(registerClient)
  client.configure(initcallClient)
  client.configure(testcallClient)
  client.configure(generatetokenClient)
  client.configure(initiatecallClient)
  client.configure(incidentsClient)
  client.configure(ticketscomplainsClient)
  client.configure(genericClient)
  client.configure(calllogsClient)
  client.configure(ticketsClient)
  return client
}
