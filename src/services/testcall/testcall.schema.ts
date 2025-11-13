// For more information about this file see https://dove.feathersjs.com/guides/cli/service.schemas.html
import { resolve, getValidator, querySyntax } from '@feathersjs/schema'
import type { FromSchema } from '@feathersjs/schema'

import type { HookContext } from '../../declarations'
import { dataValidator, queryValidator } from '../../validators'
import type { TestcallService } from './testcall.class'

// Main data model schema
export const testcallSchema = {
  $id: 'Testcall',
  type: 'object',
  additionalProperties: true,
  required: ['id', 'text'],
  properties: {
    id: { type: 'number' },

    text: { type: 'string' }
  }
} as const
export type Testcall = FromSchema<typeof testcallSchema>
export const testcallValidator = getValidator(testcallSchema, dataValidator)
export const testcallResolver = resolve<Testcall, HookContext<TestcallService>>({})

export const testcallExternalResolver = resolve<Testcall, HookContext<TestcallService>>({})

// Schema for creating new data
export const testcallDataSchema = {
  $id: 'TestcallData',
  type: 'object',
  additionalProperties: true,
  // required: ['text'],
  properties: {
    ...testcallSchema.properties
  }
} as const
export type TestcallData = FromSchema<typeof testcallDataSchema>
export const testcallDataValidator = getValidator(testcallDataSchema, dataValidator)
export const testcallDataResolver = resolve<TestcallData, HookContext<TestcallService>>({})

// Schema for updating existing data
export const testcallPatchSchema = {
  $id: 'TestcallPatch',
  type: 'object',
  additionalProperties: true,
  required: [],
  properties: {
    ...testcallSchema.properties
  }
} as const
export type TestcallPatch = FromSchema<typeof testcallPatchSchema>
export const testcallPatchValidator = getValidator(testcallPatchSchema, dataValidator)
export const testcallPatchResolver = resolve<TestcallPatch, HookContext<TestcallService>>({})

// Schema for allowed query properties
export const testcallQuerySchema = {
  $id: 'TestcallQuery',
  type: 'object',
  additionalProperties: true,
  properties: {
    ...querySyntax(testcallSchema.properties)
  }
} as const
export type TestcallQuery = FromSchema<typeof testcallQuerySchema>
export const testcallQueryValidator = getValidator(testcallQuerySchema, queryValidator)
export const testcallQueryResolver = resolve<TestcallQuery, HookContext<TestcallService>>({})
