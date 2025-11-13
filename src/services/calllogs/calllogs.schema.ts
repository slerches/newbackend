// For more information about this file see https://dove.feathersjs.com/guides/cli/service.schemas.html
import { resolve, getValidator, querySyntax } from '@feathersjs/schema'
import type { FromSchema } from '@feathersjs/schema'

import type { HookContext } from '../../declarations'
import { dataValidator, queryValidator } from '../../validators'
import type { CalllogsService } from './calllogs.class'

// Main data model schema
export const calllogsSchema = {
  $id: 'Calllogs',
  type: 'object',
  additionalProperties: true,
  required: ['id'],
  properties: {
    id: { type: 'number' },
    agent_name: { type: 'string' },
    agent_id: { type: 'number' },
    client_id: { type: 'number' },
    anonymous: { type: 'number' },
    duration: { type: 'string' },
    starttime: { type: 'string' },
    answeredtime: { type: 'string' },
    endtime: { type: 'string' },
    servicegroup: { type: 'string' },
    callid: { type: "number" }
  }
} as const
export type Calllogs = FromSchema<typeof calllogsSchema>
export const calllogsValidator = getValidator(calllogsSchema, dataValidator)
export const calllogsResolver = resolve<Calllogs, HookContext<CalllogsService>>({})

export const calllogsExternalResolver = resolve<Calllogs, HookContext<CalllogsService>>({})

// Schema for creating new data
export const calllogsDataSchema = {
  $id: 'CalllogsData',
  type: 'object',
  additionalProperties: true,
  properties: {
    ...calllogsSchema.properties
  }
} as const
export type CalllogsData = FromSchema<typeof calllogsDataSchema>
export const calllogsDataValidator = getValidator(calllogsDataSchema, dataValidator)
export const calllogsDataResolver = resolve<CalllogsData, HookContext<CalllogsService>>({})

// Schema for updating existing data
export const calllogsPatchSchema = {
  $id: 'CalllogsPatch',
  type: 'object',
  additionalProperties: true,
  required: [],
  properties: {
    ...calllogsSchema.properties
  }
} as const
export type CalllogsPatch = FromSchema<typeof calllogsPatchSchema>
export const calllogsPatchValidator = getValidator(calllogsPatchSchema, dataValidator)
export const calllogsPatchResolver = resolve<CalllogsPatch, HookContext<CalllogsService>>({})

// Schema for allowed query properties
export const calllogsQuerySchema = {
  $id: 'CalllogsQuery',
  type: 'object',
  additionalProperties: true,
  properties: {
    ...querySyntax(calllogsSchema.properties)
  }
} as const
export type CalllogsQuery = FromSchema<typeof calllogsQuerySchema>
export const calllogsQueryValidator = getValidator(calllogsQuerySchema, queryValidator)
export const calllogsQueryResolver = resolve<CalllogsQuery, HookContext<CalllogsService>>({})
