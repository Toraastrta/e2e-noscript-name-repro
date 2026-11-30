import { web } from '@e2e-dev/web';

export default {
  targets: [
    {
      engine: web(),
      app: { url: 'http://127.0.0.1:4392', command: { executable: 'node', args: ['serve.mjs'] } },
    },
  ],
};
