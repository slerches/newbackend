// For more information about this file see https://dove.feathersjs.com/guides/cli/service.html
import { authenticate } from '@feathersjs/authentication'

import { hooks as schemaHooks } from '@feathersjs/schema'
import { HookContext, NextFunction } from '@feathersjs/feathers'

import {
  incidentsDataValidator,
  incidentsPatchValidator,
  incidentsQueryValidator,
  incidentsResolver,
  incidentsExternalResolver,
  incidentsDataResolver,
  incidentsPatchResolver,
  incidentsQueryResolver
} from './incidents.schema'

import type { Application } from '../../declarations'
import { IncidentsService, getOptions } from './incidents.class'
import { incidentsPath, incidentsMethods } from './incidents.shared'
import { app as application } from '../../app'
import axios from 'axios'

export * from './incidents.class'
export * from './incidents.schema'

// A configure function that registers the service and its hooks via `app.configure`
export const incidents = (app: Application) => {
  // Register our service on the Feathers application
  app.use(incidentsPath, new IncidentsService(getOptions(app)), {
    // A list of all methods this service exposes externally
    methods: incidentsMethods,
    // You can add additional custom events to be sent to clients here
    events: []
  })
  // Initialize hooks
  app.service(incidentsPath).hooks({
    around: {
      all: [
        authenticate('jwt'),
        schemaHooks.resolveExternal(incidentsExternalResolver),
        schemaHooks.resolveResult(incidentsResolver)
      ]
    },
    before: {
      all: [
        schemaHooks.validateQuery(incidentsQueryValidator),
        schemaHooks.resolveQuery(incidentsQueryResolver)
      ],
      find: [async (ctx) => {
        let rs
        switch (ctx.arguments[0].query.fetchType) {
          case 'id':
            rs = await axios.get(`https://crmapi.softmastersgroup.com/api/incidents/${ctx.arguments[0].query.id}`)
            ctx.result = rs.data
            return
          case 'user':
            rs = await axios.get(`https://crmapi.softmastersgroup.com/api/incidents/user/${ctx.arguments[0].query.userid}`)
            ctx.result = rs.data
            return
        }
      }],
      get: [],
      create: [
        schemaHooks.validateData(incidentsDataValidator),
        schemaHooks.resolveData(incidentsDataResolver),
        async (ctx) => {
          const { data } = ctx;
          const rs = await axios.post(`https://crmapi.softmastersgroup.com/api/incidents`, data)
          console.log(rs.data)
          ctx.data = rs.data.member
        }
      ],
      patch: [
        schemaHooks.validateData(incidentsPatchValidator),
        schemaHooks.resolveData(incidentsPatchResolver)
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
    [incidentsPath]: IncidentsService
  }
}
