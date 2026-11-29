import { type } from 'arktype';
import { field, secretString } from '@prisma/composer/arktype';
import nodeBuild from '@prisma/composer/node';
import { compute } from '@prisma/composer-prisma-cloud';

const appInput = type({
  // The proxy UUID credential, bound to the platform secret UUID.
  uuid: secretString(),
  // The domain clients connect to, bound to the platform variable DOMAIN.
  domain: field(type('string')),
});

export default compute({
  name: 'app',
  deps: {},
  input: appInput,
  build: nodeBuild({
    module: import.meta.url,
    dir: '.',
    entry: './index.js',
    dependencies: 'external',
  }),
});
