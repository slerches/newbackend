// For more information about this file see https://dove.feathersjs.com/guides/cli/service.schemas.html
import { resolve, getValidator, querySyntax } from '@feathersjs/schema'
import type { FromSchema } from '@feathersjs/schema'

import type { HookContext } from '../../declarations'
import { dataValidator, queryValidator } from '../../validators'
import type { IncidentsService } from './incidents.class'

// Main data model schema
export const incidentsSchema = {
  $id: 'Incidents',
  type: 'object',
  additionalProperties: false,
  required: ['id', 'userId'],
  properties: {
    id: { type: 'number' },
    userId: { type: 'number' },
    title: { type: 'string' },
    description: { type: 'string' },
    status: { type: 'string' },
    app: { type: 'string' },
    priority: { type: 'string' },
    fetchType: { type: 'string' }
  }
} as const
export type Incidents = FromSchema<typeof incidentsSchema>
export const incidentsValidator = getValidator(incidentsSchema, dataValidator)
export const incidentsResolver = resolve<Incidents, HookContext<IncidentsService>>({})

export const incidentsExternalResolver = resolve<Incidents, HookContext<IncidentsService>>({})

// Schema for creating new data
export const incidentsDataSchema = {
  $id: 'IncidentsData',
  type: 'object',
  additionalProperties: false,
  required: ['userId'],
  properties: {
    ...incidentsSchema.properties
  }
} as const
export type IncidentsData = FromSchema<typeof incidentsDataSchema>
export const incidentsDataValidator = getValidator(incidentsDataSchema, dataValidator)
export const incidentsDataResolver = resolve<IncidentsData, HookContext<IncidentsService>>({})

// Schema for updating existing data
export const incidentsPatchSchema = {
  $id: 'IncidentsPatch',
  type: 'object',
  additionalProperties: false,
  required: [],
  properties: {
    ...incidentsSchema.properties
  }
} as const
export type IncidentsPatch = FromSchema<typeof incidentsPatchSchema>
export const incidentsPatchValidator = getValidator(incidentsPatchSchema, dataValidator)
export const incidentsPatchResolver = resolve<IncidentsPatch, HookContext<IncidentsService>>({})

// Schema for allowed query properties
export const incidentsQuerySchema = {
  $id: 'IncidentsQuery',
  type: 'object',
  additionalProperties: false,
  properties: {
    ...querySyntax(incidentsSchema.properties)
  }
} as const
export type IncidentsQuery = FromSchema<typeof incidentsQuerySchema>
export const incidentsQueryValidator = getValidator(incidentsQuerySchema, queryValidator)
export const incidentsQueryResolver = resolve<IncidentsQuery, HookContext<IncidentsService>>({})
