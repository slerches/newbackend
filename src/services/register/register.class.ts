// For more information about this file see https://dove.feathersjs.com/guides/cli/service.class.html#database-services
import type { Params } from '@feathersjs/feathers'
import { KnexService } from '@feathersjs/knex'
import type { KnexAdapterParams, KnexAdapterOptions } from '@feathersjs/knex'

import type { Application } from '../../declarations'
import type { Register, RegisterData, RegisterPatch, RegisterQuery } from './register.schema'

export type { Register, RegisterData, RegisterPatch, RegisterQuery }

export interface RegisterParams extends KnexAdapterParams<RegisterQuery> {}

// By default calls the standard Knex adapter service methods but can be customized with your own functionality.
export class RegisterService<ServiceParams extends Params = RegisterParams> extends KnexService<
  Register,
  RegisterData,
  RegisterParams,
  RegisterPatch
> {}

export const getOptions = (app: Application): KnexAdapterOptions => {
  return {
    paginate: app.get('paginate'),
    Model: app.get('postgresqlClient'),
    name: 'register'
  }
}
