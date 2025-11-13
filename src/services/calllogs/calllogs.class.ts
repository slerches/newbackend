// For more information about this file see https://dove.feathersjs.com/guides/cli/service.class.html#database-services
import type { Params } from '@feathersjs/feathers'
import { KnexService } from '@feathersjs/knex'
import type { KnexAdapterParams, KnexAdapterOptions } from '@feathersjs/knex'

import type { Application } from '../../declarations'
import type { Calllogs, CalllogsData, CalllogsPatch, CalllogsQuery } from './calllogs.schema'

export type { Calllogs, CalllogsData, CalllogsPatch, CalllogsQuery }

export interface CalllogsParams extends KnexAdapterParams<CalllogsQuery> {}

// By default calls the standard Knex adapter service methods but can be customized with your own functionality.
export class CalllogsService<ServiceParams extends Params = CalllogsParams> extends KnexService<
  Calllogs,
  CalllogsData,
  CalllogsParams,
  CalllogsPatch
> {}

export const getOptions = (app: Application): KnexAdapterOptions => {
  return {
    paginate: app.get('paginate'),
    Model: app.get('postgresqlClient'),
    name: 'calllogs'
  }
}
