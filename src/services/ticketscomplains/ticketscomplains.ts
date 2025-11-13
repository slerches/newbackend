// For more information about this file see https://dove.feathersjs.com/guides/cli/service.html
import { authenticate } from '@feathersjs/authentication'

import type { Application } from '../../declarations'
import { TicketscomplainsService, getOptions } from './ticketscomplains.class'
import { ticketscomplainsPath, ticketscomplainsMethods } from './ticketscomplains.shared'

export * from './ticketscomplains.class'

const tempTicketscomplains = [
  {
    id: 1,
    ticket_id: 1,
    complain: `We want to ensure we always deliver the highest level of service to our customers and it's important that you are satisfied with your experience. If this has not been the case and a mistake has been made, we want to know so we can understand what happened, resolve the problem for you, and to learn from the situation to improve our service for the future.
    All complaints will be taken seriously, and we aim to ensure we get in contact with you as soon as possible. Just Submit a Request in writing via our complaint/feedback form. This will make sure your complaint reaches the correct team.`,
    agent_name: 'John Akado',
    calltype: 'Video',
    createdAt: '18-May-2025 10:20am',
    complainant: 'Jame A Asafuah'
  },
  {
    id: 2,
    ticket_id: 2,
    complain: `Thanks for the message and I’m sorry to hear about the trouble. We do our best to pack products carefully, but sometimes things happen in transit. I’m happy to get you a replacement — you’ll just need to ship the original item back to us. I’ve attached a prepaid shipping label to this message`,
    agent_name: 'John Asses',
    calltype: 'Audio',
    createdAt: '19-May-2025 12:13pm',
    complainant: 'Jame A Asafuah'
  },
  {
    id: 3,
    ticket_id: 2,
    complain: `Whether you want to find out your rights, who to contact about your issue, or simply raise your complaint, Resolver will help you find the answer.`,
    agent_name: 'Kwame Ansong',
    calltype: 'Video',
    createdAt: '13-July-2025 11:34am',
    complainant: 'Jame A Asafuah'
  }
]
// A configure function that registers the service and its hooks via `app.configure`
export const ticketscomplains = (app: Application) => {
  // Register our service on the Feathers application
  app.use(ticketscomplainsPath, new TicketscomplainsService(getOptions(app)), {
    // A list of all methods this service exposes externally
    methods: ticketscomplainsMethods,
    // You can add additional custom events to be sent to clients here
    events: []
  })
  // Initialize hooks
  app.service(ticketscomplainsPath).hooks({
    around: {
      all: [authenticate('jwt')]
    },
    before: {
      all: [],
      find: [(ctx) => {
        ctx.result = tempTicketscomplains.filter(ticket => ticket.ticket_id == ctx.arguments[0].query.ticket_id)
      }],
      get: [],
      create: [(ctx) => {
        const newId = tempTicketscomplains.length + 1;
        ctx.data = { ...ctx.data, id: newId }
        console.log(ctx.data)
        tempTicketscomplains.push(ctx.data)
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
    [ticketscomplainsPath]: TicketscomplainsService
  }
}
