import request from 'supertest';
import mongoose from 'mongoose';
import express from 'express';
import routes from '../src/routes';
import bodyParser from 'body-parser';
const app = express();
app.use(bodyParser.json());
app.use('/', routes);
let token = '';
let deviceId = '';
beforeAll(async () => {
    await mongoose.connect('mongodb://127.0.0.1:27017/curvvtech_test2');
    await request(app).post('/auth/signup').send({
        name: 'A', email: 'a@a.com', password: 'Pass1234'
    });
    const login = await request(app).post('/auth/login').send({
        email: 'a@a.com', password: 'Pass1234'
    });
    token = login.body.token;
});
afterAll(async () => {
    await mongoose.connection.db.dropDatabase();
    await mongoose.disconnect();
});
it('creates, lists, heartbeats, logs, usage', async () => {
    const created = await request(app).post('/devices').set('Authorization', `Bearer ${token}`).send({
        name: 'Living Room Light', type: 'light', status: 'active'
    });
    expect(created.body.success).toBe(true);
    deviceId = created.body.device.id;
    const list = await request(app).get('/devices?type=light&status=active').set('Authorization', `Bearer ${token}`);
    expect(list.body.success).toBe(true);
    expect(list.body.devices.length).toBeGreaterThan(0);
    const hb = await request(app).post(`/devices/${deviceId}/heartbeat`)
        .set('Authorization', `Bearer ${token}`).send({ status: 'active' });
    expect(hb.body.success).toBe(true);
    expect(hb.body.last_active_at).toBeTruthy();
    await request(app).post(`/devices/${deviceId}/logs`)
        .set('Authorization', `Bearer ${token}`).send({ event: 'units_consumed', value: 2 });
    const logs = await request(app).get(`/devices/${deviceId}/logs?limit=10`)
        .set('Authorization', `Bearer ${token}`);
    expect(logs.body.success).toBe(true);
    expect(logs.body.logs.length).toBeGreaterThan(0);
    const usage = await request(app).get(`/devices/${deviceId}/usage?range=24h`)
        .set('Authorization', `Bearer ${token}`);
    expect(usage.body.success).toBe(true);
});
//# sourceMappingURL=devices.test.js.map