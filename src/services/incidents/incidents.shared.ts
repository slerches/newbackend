// For more information about this file see https://dove.feathersjs.com/guides/cli/service.shared.html
import type { Params } from '@feathersjs/feathers'
import type { ClientApplication } from '../../client'
import type {
  Incidents,
  IncidentsData,
  IncidentsPatch,
  IncidentsQuery,
  IncidentsService
} from './incidents.class'

export type { Incidents, IncidentsData, IncidentsPatch, IncidentsQuery }

export type IncidentsClientService = Pick<
  IncidentsService<Params<IncidentsQuery>>,
  (typeof incidentsMethods)[number]
>

export const incidentsPath = 'incidents'

export const incidentsMethods: Array<keyof IncidentsService> = ['find', 'get', 'create', 'patch', 'remove']

export const incidentsClient = (client: ClientApplication) => {
  const connection = client.get('connection')

  client.use(incidentsPath, connection.service(incidentsPath), {
    methods: incidentsMethods
  })
}

// Add this service to the client service type index
declare module '../../client' {
  interface ServiceTypes {
    [incidentsPath]: IncidentsClientService
  }
}
