// For more information about this file see https://dove.feathersjs.com/guides/cli/service.html
import { authenticate } from '@feathersjs/authentication'

import type { Application } from '../../declarations'
import { InitiatecallService, getOptions } from './initiatecall.class'
import { initiatecallPath, initiatecallMethods } from './initiatecall.shared'

export * from './initiatecall.class'

// A configure function that registers the service and its hooks via `app.configure`
export const initiatecall = (app: Application) => {
  // Register our service on the Feathers application
  app.use(initiatecallPath, new InitiatecallService(getOptions(app)), {
    // A list of all methods this service exposes externally
    methods: initiatecallMethods,
    // You can add additional custom events to be sent to clients here
    events: []
  })
  // Initialize hooks
  app.service(initiatecallPath).hooks({
    around: {
      // all: [authenticate('jwt')]
      all: []
    },
    before: {
      all: [],
      find: [],
      get: [],
      create: [
        async ctx => {
          switch (ctx.data.state) {
            case 'init':
              ctx.data = {
                ...ctx.data,
                clientname: ctx.params?.user?.clientname,
                number: ctx.params?.user?.number,
                email: ctx.params?.user?.email
              }
              const va = Math.floor(Math.random() * 45)

              return

            case 'acquireuser':
              await ctx.app.service('users').patch(ctx.data.user_id, { peer: +ctx.data.agent_id })
              return
          }
        }
      ],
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
    [initiatecallPath]: InitiatecallService
  }
}
