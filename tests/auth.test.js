import request from 'supertest';
import mongoose from 'mongoose';
import express from 'express';
import routes from '../src/routes';
import bodyParser from 'body-parser';
const app = express();
app.use(bodyParser.json());
app.use('/', routes);
beforeAll(async () => {
    await mongoose.connect('mongodb://127.0.0.1:27017/curvvtech_test');
});
afterAll(async () => {
    await mongoose.connection.db.dropDatabase();
    await mongoose.disconnect();
});
describe('Auth', () => {
    it('signs up and logs in', async () => {
        const signup = await request(app).post('/auth/signup').send({
            name: 'John Doe', email: 'john@test.com', password: 'SecurePass123'
        });
        expect(signup.body.success).toBe(true);
        const login = await request(app).post('/auth/login').send({
            email: 'john@test.com', password: 'SecurePass123'
        });
        expect(login.body.success).toBe(true);
        expect(login.body.token).toBeTruthy();
    });
});
//# sourceMappingURL=auth.test.js.map