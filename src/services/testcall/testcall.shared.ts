// For more information about this file see https://dove.feathersjs.com/guides/cli/service.shared.html
import type { Params } from '@feathersjs/feathers'
import type { ClientApplication } from '../../client'
import type { Testcall, TestcallData, TestcallPatch, TestcallQuery, TestcallService } from './testcall.class'

export type { Testcall, TestcallData, TestcallPatch, TestcallQuery }

export type TestcallClientService = Pick<
  TestcallService<Params<TestcallQuery>>,
  (typeof testcallMethods)[number]
>

export const testcallPath = 'testcall'

export const testcallMethods: Array<keyof TestcallService> = ['find', 'get', 'create', 'patch', 'remove']

export const testcallClient = (client: ClientApplication) => {
  const connection = client.get('connection')

  client.use(testcallPath, connection.service(testcallPath), {
    methods: testcallMethods
  })
}

// Add this service to the client service type index
declare module '../../client' {
  interface ServiceTypes {
    [testcallPath]: TestcallClientService
  }
}
