// For more information about this file see https://dove.feathersjs.com/guides/cli/service.schemas.html
import { resolve, getValidator, querySyntax } from '@feathersjs/schema'
import type { FromSchema } from '@feathersjs/schema'

import type { HookContext } from '../../declarations'
import { dataValidator, queryValidator } from '../../validators'
import type { TicketsService } from './tickets.class'

// Main data model schema
export const ticketsSchema = {
  $id: 'Tickets',
  type: 'object',
  additionalProperties: false,
  required: ['id'],
  properties: {
    id: { type: 'number' },
    ticket_id: { type: "number" },
    subject: { type: 'string' },
    complain: { type: 'string' },
    agent_name: { type: 'string' },
    calltype: { type: 'string' },
    complainant: { type: 'string' },
    app: { type: 'string' },
    service_provider: { type: 'string' },
    telnumber: { type: 'string' },
    email: { type: 'string' },
    anonymous: { type: "number" },
    status: { type: 'string' },
    createdAt: { type: 'string' },
    updatedAt: { type: 'string' },
  }
} as const
export type Tickets = FromSchema<typeof ticketsSchema>
export const ticketsValidator = getValidator(ticketsSchema, dataValidator)
export const ticketsResolver = resolve<Tickets, HookContext<TicketsService>>({})

export const ticketsExternalResolver = resolve<Tickets, HookContext<TicketsService>>({})

// Schema for creating new data
export const ticketsDataSchema = {
  $id: 'TicketsData',
  type: 'object',
  additionalProperties: true,
  properties: {
    ...ticketsSchema.properties
  }
} as const
export type TicketsData = FromSchema<typeof ticketsDataSchema>
export const ticketsDataValidator = getValidator(ticketsDataSchema, dataValidator)
export const ticketsDataResolver = resolve<TicketsData, HookContext<TicketsService>>({})

// Schema for updating existing data
export const ticketsPatchSchema = {
  $id: 'TicketsPatch',
  type: 'object',
  additionalProperties: true,
  required: [],
  properties: {
    ...ticketsSchema.properties
  }
} as const
export type TicketsPatch = FromSchema<typeof ticketsPatchSchema>
export const ticketsPatchValidator = getValidator(ticketsPatchSchema, dataValidator)
export const ticketsPatchResolver = resolve<TicketsPatch, HookContext<TicketsService>>({})

// Schema for allowed query properties
export const ticketsQuerySchema = {
  $id: 'TicketsQuery',
  type: 'object',
  additionalProperties: true,
  properties: {
    ...querySyntax(ticketsSchema.properties)
  }
} as const
export type TicketsQuery = FromSchema<typeof ticketsQuerySchema>
export const ticketsQueryValidator = getValidator(ticketsQuerySchema, queryValidator)
export const ticketsQueryResolver = resolve<TicketsQuery, HookContext<TicketsService>>({})
