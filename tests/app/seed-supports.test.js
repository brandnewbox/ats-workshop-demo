// @vitest-environment node
import request from 'supertest';
import { expect, it } from 'vitest';
import { createApp } from '../../server/src/app.js';
import { openDatabase } from '../../server/src/db.js';
import { seed } from '../../server/src/seed.js';

it('seeds a reading colour that the supports API accepts', async () => {
  const db = openDatabase(':memory:');
  seed(db);
  const app = createApp({ db, sessionSecret: 'test-session-secret', adminExportToken: 'test-admin-token' });
  const agent = request.agent(app);
  await agent.post('/api/login').send({ username: 'student3', password: 'practice3' }).expect(200);

  const supports = (await agent.get('/api/supports').expect(200)).body;
  expect(supports.readingColour).toBe('light-green');
  await agent.put('/api/supports').send(supports).expect(200);
});
