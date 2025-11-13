// For more information about this file see https://dove.feathersjs.com/guides/cli/service.html
import { authenticate } from '@feathersjs/authentication'

import type { Application } from '../../declarations'
import { GenericService, getOptions } from './generic.class'
import { genericPath, genericMethods } from './generic.shared'
import axios from 'axios'

export * from './generic.class'

// A configure function that registers the service and its hooks via `app.configure`
export const generic = (app: Application) => {
  // Register our service on the Feathers application
  app.use(genericPath, new GenericService(getOptions(app)), {
    // A list of all methods this service exposes externally
    methods: genericMethods,
    // You can add additional custom events to be sent to clients here
    events: []
  })
  // Initialize hooks
  app.service(genericPath).hooks({
    around: {
      all: [authenticate('jwt')]
    },
    before: {
      all: [],
      find: [async (ctx) => {
        const { app, params } = ctx;
        let rs
        const table = params.query?.table;
        switch (table) {
          case 'users':
            rs = await axios.get('https://crmapi.softmastersgroup.com/api/users')
            ctx.result = rs.data
            return
        }

      }],
      get: [],
      create: [async (ctx) => {

      }],
      patch: [],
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
    [genericPath]: GenericService
  }
}
