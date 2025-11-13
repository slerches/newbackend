// For more information about this file see https://dove.feathersjs.com/guides/cli/service.class.html#database-services
import type { Params } from '@feathersjs/feathers'
import { KnexService } from '@feathersjs/knex'
import type { KnexAdapterParams, KnexAdapterOptions } from '@feathersjs/knex'

import type { Application } from '../../declarations'
import type { Initcall, InitcallData, InitcallPatch, InitcallQuery } from './initcall.schema'

export type { Initcall, InitcallData, InitcallPatch, InitcallQuery }

export interface InitcallParams extends KnexAdapterParams<InitcallQuery> {}

// By default calls the standard Knex adapter service methods but can be customized with your own functionality.
export class InitcallService<ServiceParams extends Params = InitcallParams> extends KnexService<
  Initcall,
  InitcallData,
  InitcallParams,
  InitcallPatch
> {}

export const getOptions = (app: Application): KnexAdapterOptions => {
  return {
    paginate: app.get('paginate'),
    Model: app.get('postgresqlClient'),
    name: 'initcall'
  }
}
