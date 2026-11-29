import { appRoot } from '@prisma/composer';
import { variable } from '@prisma/composer-prisma-cloud';
import service from './container/nodejs/service.mjs';

export default appRoot('argosbx', ({ provision }) => {
  const uuid = provision(variable.secret({ name: 'UUID' })); // Proxy UUID: the credential in every node link and login password.
  const domain = provision(variable({ name: 'DOMAIN' })); // Domain clients connect to for the vless-ws-tls node link.

  provision(service, { input: { uuid, domain } });
});
