import { tickets } from './tickets/tickets'
import { calllogs } from './calllogs/calllogs'
import { generic } from './generic/generic'
import { ticketscomplains } from './ticketscomplains/ticketscomplains'
import { incidents } from './incidents/incidents'
import { initiatecall } from './initiatecall/initiatecall'
import { generatetoken } from './generatetoken/generatetoken'
import { testcall } from './testcall/testcall'
import { initcall } from './initcall/initcall'
import { register } from './register/register'
import { user } from './users/users'
// For more information about this file see https://dove.feathersjs.com/guides/cli/application.html#configure-functions
import type { Application } from '../declarations'

export const services = (app: Application) => {
  app.configure(tickets)
  app.configure(calllogs)
  app.configure(generic)
  app.configure(ticketscomplains)
  app.configure(incidents)
  app.configure(initiatecall)
  app.configure(generatetoken)
  app.configure(testcall)
  app.configure(initcall)
  app.configure(register)
  app.configure(user)
  // All services will be registered here
}
