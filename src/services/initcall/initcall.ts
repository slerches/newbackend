// For more information about this file see https://dove.feathersjs.com/guides/cli/service.html
import { authenticate } from '@feathersjs/authentication'

import { hooks as schemaHooks } from '@feathersjs/schema'

import {
  initcallDataValidator,
  initcallPatchValidator,
  initcallQueryValidator,
  initcallResolver,
  initcallExternalResolver,
  initcallDataResolver,
  initcallPatchResolver,
  initcallQueryResolver
} from './initcall.schema'

import type { Application } from '../../declarations'
import { InitcallService, getOptions } from './initcall.class'
import { initcallPath, initcallMethods } from './initcall.shared'

export * from './initcall.class'
export * from './initcall.schema'

// A configure function that registers the service and its hooks via `app.configure`
export const initcall = (app: Application) => {
  // Register our service on the Feathers application
  app.use(initcallPath, new InitcallService(getOptions(app)), {
    // A list of all methods this service exposes externally
    methods: initcallMethods,
    // You can add additional custom events to be sent to clients here
    events: []
  })
  // Initialize hooks
  app.service(initcallPath).hooks({
    around: {
      all: [
        authenticate('jwt'),
        schemaHooks.resolveExternal(initcallExternalResolver),
        schemaHooks.resolveResult(initcallResolver)
      ]
    },
    before: {
      all: [
        schemaHooks.validateQuery(initcallQueryValidator),
        schemaHooks.resolveQuery(initcallQueryResolver)
      ],
      find: [],
      get: [],
      create: [
        schemaHooks.validateData(initcallDataValidator),
        schemaHooks.resolveData(initcallDataResolver)
      ],
      patch: [
        schemaHooks.validateData(initcallPatchValidator),
        schemaHooks.resolveData(initcallPatchResolver)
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
    [initcallPath]: InitcallService
  }
}
