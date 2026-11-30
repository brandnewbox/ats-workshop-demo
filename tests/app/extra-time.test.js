// @vitest-environment node
import request from 'supertest';
import { beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../../server/src/app.js';
import { openDatabase } from '../../server/src/db.js';
import { seed } from '../../server/src/seed.js';
import { PASSWORDS } from '../support/fixtures.js';

let app;

beforeEach(() => {
  const db = openDatabase(':memory:');
  seed(db);
  app = createApp({ db, sessionSecret: 'test-session-secret', adminExportToken: 'test-admin-token' });
});

async function agentFor(username) {
  const agent = request.agent(app);
  await agent.post('/api/login').send({ username, password: PASSWORDS[username] }).expect(200);
  return agent;
}

describe('extra time', () => {
  it('gives a student with extra time one and a half times the test minutes', async () => {
    const agent = await agentFor('student2');
    const res = await agent.post('/api/tests/1/attempts').expect(201);
    expect(res.body.minutes).toBe(22.5);

    const attempt = (await agent.get(`/api/attempts/${res.body.id}`)).body;
    expect(attempt.minutes).toBe(22.5);
    expect(attempt.timeLeft).toBeGreaterThan(15 * 60);
  });

  it('keeps the normal time for a student without extra time', async () => {
    const agent = await agentFor('student1');
    const res = await agent.post('/api/tests/1/attempts').expect(201);
    expect(res.body.minutes).toBe(15);
  });
});
