// For more information about this file see https://dove.feathersjs.com/guides/cli/service.class.html#database-services
import type { Params } from '@feathersjs/feathers'
import { KnexService } from '@feathersjs/knex'
import type { KnexAdapterParams, KnexAdapterOptions } from '@feathersjs/knex'

import type { Application } from '../../declarations'
import type { Testcall, TestcallData, TestcallPatch, TestcallQuery } from './testcall.schema'

export type { Testcall, TestcallData, TestcallPatch, TestcallQuery }

export interface TestcallParams extends KnexAdapterParams<TestcallQuery> {}

// By default calls the standard Knex adapter service methods but can be customized with your own functionality.
export class TestcallService<ServiceParams extends Params = TestcallParams> extends KnexService<
  Testcall,
  TestcallData,
  TestcallParams,
  TestcallPatch
> {}

export const getOptions = (app: Application): KnexAdapterOptions => {
  return {
    paginate: app.get('paginate'),
    Model: app.get('postgresqlClient'),
    name: 'testcall'
  }
}
