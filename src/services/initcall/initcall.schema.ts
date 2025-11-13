// For more information about this file see https://dove.feathersjs.com/guides/cli/service.schemas.html
import { resolve, getValidator, querySyntax } from '@feathersjs/schema'
import type { FromSchema } from '@feathersjs/schema'

import type { HookContext } from '../../declarations'
import { dataValidator, queryValidator } from '../../validators'
import type { InitcallService } from './initcall.class'

// Main data model schema
export const initcallSchema = {
  $id: 'Initcall',
  type: 'object',
  additionalProperties: false,
  required: ['id', 'text'],
  properties: {
    id: { type: 'number' },

    text: { type: 'string' }
  }
} as const
export type Initcall = FromSchema<typeof initcallSchema>
export const initcallValidator = getValidator(initcallSchema, dataValidator)
export const initcallResolver = resolve<Initcall, HookContext<InitcallService>>({})

export const initcallExternalResolver = resolve<Initcall, HookContext<InitcallService>>({})

// Schema for creating new data
export const initcallDataSchema = {
  $id: 'InitcallData',
  type: 'object',
  additionalProperties: false,
  required: ['text'],
  properties: {
    ...initcallSchema.properties
  }
} as const
export type InitcallData = FromSchema<typeof initcallDataSchema>
export const initcallDataValidator = getValidator(initcallDataSchema, dataValidator)
export const initcallDataResolver = resolve<InitcallData, HookContext<InitcallService>>({})

// Schema for updating existing data
export const initcallPatchSchema = {
  $id: 'InitcallPatch',
  type: 'object',
  additionalProperties: false,
  required: [],
  properties: {
    ...initcallSchema.properties
  }
} as const
export type InitcallPatch = FromSchema<typeof initcallPatchSchema>
export const initcallPatchValidator = getValidator(initcallPatchSchema, dataValidator)
export const initcallPatchResolver = resolve<InitcallPatch, HookContext<InitcallService>>({})

// Schema for allowed query properties
export const initcallQuerySchema = {
  $id: 'InitcallQuery',
  type: 'object',
  additionalProperties: false,
  properties: {
    ...querySyntax(initcallSchema.properties)
  }
} as const
export type InitcallQuery = FromSchema<typeof initcallQuerySchema>
export const initcallQueryValidator = getValidator(initcallQuerySchema, queryValidator)
export const initcallQueryResolver = resolve<InitcallQuery, HookContext<InitcallService>>({})
