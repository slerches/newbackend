// For more information about this file see https://dove.feathersjs.com/guides/cli/service.html
import { authenticate } from '@feathersjs/authentication'

import type { Application, HookContext } from '../../declarations'
import { GeneratetokenService, getOptions } from './generatetoken.class'
import { generatetokenPath, generatetokenMethods } from './generatetoken.shared'
import axios from 'axios'
export * from './generatetoken.class'
const APPLICATION_SERVER_URL = 'https://asafuah.com'
// const APPLICATION_SERVER_URL = 'http://localhost:5443'
// const APPLICATION_SERVER_URL = 'https://41.220.48.84:5443/'
// A configure function that registers the service and its hooks via `app.configure`
export const generatetoken = (app: Application) => {
  // Register our service on the Feathers application
  app.use(generatetokenPath, new GeneratetokenService(getOptions(app)), {
    // A list of all methods this service exposes externally
    methods: generatetokenMethods,
    // You can add additional custom events to be sent to clients here
    events: []
  })
  // Initialize hooks
  app.service(generatetokenPath).hooks({
    around: {
      // all: [authenticate('jwt')]
      all: []
    },
    before: {
      all: [],
      find: [
        async (ctx: HookContext) => {
          //app.channel(`user/${targetUserId}`).send(result);
          const { params } = ctx
          let sessionObject: any = {}
          let sessionId = params.query?.sessionID
          if (!sessionId) {
            sessionObject = { customSessionId: params.query?.sessionID }
            const session = await axios.post(
              APPLICATION_SERVER_URL + '/openvidu/api/sessions',
              {},
              {
                headers: {
                  Authorization: 'Basic ' + btoa('OPENVIDUAPP:MaSecrete2025'),
                  'Content-Type': 'application/json'
                }
              }
            )
            sessionId = session.data.sessionId
          }

          const response = await axios.post(
            APPLICATION_SERVER_URL + '/openvidu/api/sessions/' + sessionId + '/connection',
            {},
            {
              headers: {
                Authorization: 'Basic ' + btoa('OPENVIDUAPP:MaSecrete2025'),
                'Content-Type': 'application/json'
              }
            }
          )
          console.log(response.data.token)
          // response.data.token = response.data.token.replace("wss://127.0.0.1:6443", "ws://localhost:6443");
          console.log(response.data.token)
          ctx.result = response.data
        }
      ],
      get: [],
      create: [],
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
//localhost:5443?
// Add this service to the service type index
declare module '../../declarations' {
  interface ServiceTypes {
    [generatetokenPath]: GeneratetokenService
  }
}
