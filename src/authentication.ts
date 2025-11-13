// For more information about this file see https://dove.feathersjs.com/guides/cli/authentication.html
import { AuthenticationRequest, AuthenticationResult, AuthenticationService, JWTStrategy } from '@feathersjs/authentication'
import { LocalStrategy } from '@feathersjs/authentication-local'
import { oauth, OAuthStrategy } from '@feathersjs/authentication-oauth'
import type { Params } from '@feathersjs/feathers';

import type { Application } from './declarations'
import axios from 'axios';

declare module './declarations' {
  interface ServiceTypes {
    authentication: AuthenticationService
  }
}

class LenientLocalStrategy extends LocalStrategy {
  async authenticate(data: AuthenticationRequest, params: Params): Promise<{
    [x: string]: any;
    authentication: {
      strategy: string;
    };
  }> {

    const { email, password } = data;
    const temp_password = 'temp_password'
    const usersDB = this.app?.service('users')
    try {
      if (email === 'anonymous') {
        console.log("Auth anonymous", email)
        const date = (Date.now() + Math.floor(Math.random() * 80)).toString()
        data.email = date.substring(date.length / 2 + 1) + '@' + date.substring(0, date.length / 2) + '.any'
        data.password = date
        await usersDB?.create({ email: data.email, password: data.password, agentgroupname: '', servicegroup: password, clientname: 'anonymous-' + date.substring(date.length / 2 + 1), number: date, anonymous: 1 })
      } else {
        const rs: any = await axios.post("https://crmapi.softmastersgroup.com/api/auth", {
          email,
          password
        })

        if (rs && rs.data.message === 'Authentication successful') {

          const pathUser = await usersDB?.find({ query: { email } })
          const authuser = rs.data.userdata.user
          if (pathUser.total === 0) {
            await usersDB?.create({ id: authuser.id, email, password: temp_password, servicegroup: authuser.app, agentgroupname: authuser.access === 0 ? '' : authuser.app, clientname: authuser.name, number: authuser.id.toString(), token: rs.data.userdata.token })
          } else {
            await usersDB?.patch(pathUser.data[0].id, { token: rs.data.userdata.token, agentgroupname: authuser.access === 0 ? '' : authuser.app })
          }
          data.password = temp_password
        }
      }
      return await super.authenticate(data, params);
    } catch (e) {
      console.log(e)
    }
    return await super.authenticate(data, params);
  }
}

export const authentication = (app: Application) => {
  const authentication = new AuthenticationService(app)

  authentication.register('jwt', new JWTStrategy())
  authentication.register('local', new LenientLocalStrategy())
  authentication.register('google', new OAuthStrategy())
  authentication.register('facebook', new OAuthStrategy())
  authentication.register('twitter', new OAuthStrategy())
  authentication.register('github', new OAuthStrategy())
  authentication.register('auth0', new OAuthStrategy())

  app.use('authentication', authentication)
  app.configure(oauth())
}
