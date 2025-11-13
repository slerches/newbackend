// For more information about this file see https://dove.feathersjs.com/guides/cli/service.html

import { hooks as schemaHooks } from '@feathersjs/schema'

import {
  testcallDataValidator,
  testcallPatchValidator,
  testcallQueryValidator,
  testcallResolver,
  testcallExternalResolver,
  testcallDataResolver,
  testcallPatchResolver,
  testcallQueryResolver
} from './testcall.schema'

import type { Application } from '../../declarations'
import { TestcallService, getOptions } from './testcall.class'
import { testcallPath, testcallMethods } from './testcall.shared'
import knex, { Knex } from 'knex';

export * from './testcall.class'
export * from './testcall.schema'

// A configure function that registers the service and its hooks via `app.configure`
export const testcall = (app: Application) => {
  // Register our service on the Feathers application
  app.use(testcallPath, new TestcallService(getOptions(app)), {
    // A list of all methods this service exposes externally
    methods: testcallMethods,
    // You can add additional custom events to be sent to clients here
    events: []
  })
  // Initialize hooks
  app.service(testcallPath).hooks({
    around: {
      all: [
        schemaHooks.resolveExternal(testcallExternalResolver),
        schemaHooks.resolveResult(testcallResolver)
      ]
    },
    before: {
      all: [
        schemaHooks.validateQuery(testcallQueryValidator),
        schemaHooks.resolveQuery(testcallQueryResolver)
      ],
      find: [
        async ctx => {
          const { app } = ctx;
          const config = app.get('postgresql');   // or 'postgresql' / 'sqlite' depending on adapter
          // const db: Knex = knex(config);

          // app.set('knexClient', db);
          // const db = app.get('knexClient') as Knex;
          // const rs = app.service('users').find({ query: { service: 'umopay' } })
          // const rss = app.service('users').find({
          //   knex: db('users').whereRaw("clientName like '%ko%'")
          // });

          // console.log(rss)
        }
      ],
      get: [],
      create: [
        schemaHooks.validateData(testcallDataValidator),
        schemaHooks.resolveData(testcallDataResolver)
      ],
      patch: [
        schemaHooks.validateData(testcallPatchValidator),
        schemaHooks.resolveData(testcallPatchResolver)
      ],
      remove: []
    },
    after: {
      all: []
    },
    error: {
      all: []
    }
  })
}

// Add this service to the service type index
declare module '../../declarations' {
  interface ServiceTypes {
    [testcallPath]: TestcallService
  }
}
