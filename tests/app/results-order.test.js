// @vitest-environment node
import request from 'supertest';
import { expect, it } from 'vitest';
import { createApp } from '../../server/src/app.js';
import { openDatabase } from '../../server/src/db.js';
import { seed } from '../../server/src/seed.js';

it('lists results newest first across month boundaries', async () => {
  const db = openDatabase(':memory:');
  seed(db);
  const app = createApp({ db, sessionSecret: 'test-session-secret', adminExportToken: 'test-admin-token' });
  const agent = request.agent(app);
  await agent.post('/api/login').send({ username: 'student1', password: 'practice1' }).expect(200);

  const results = (await agent.get('/api/results').expect(200)).body;
  expect(results.map((r) => r.date)).toEqual(['10/14/2026', '10/2/2026', '9/30/2026']);
});
