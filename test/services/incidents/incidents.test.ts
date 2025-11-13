// For more information about this file see https://dove.feathersjs.com/guides/cli/service.test.html
import assert from 'assert'
import { app } from '../../../src/app'

describe('incidents service', () => {
  it('registered the service', () => {
    const service = app.service('incidents')

    assert.ok(service, 'Registered the service')
  })
})
