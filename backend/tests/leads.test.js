const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../app');
const Lead = require('../models/Lead');

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

beforeEach(async () => {
  await Lead.deleteMany({});
});

describe('Leads API', () => {
  test('POST /leads - should create a new lead', async () => {
    const res = await request(app)
      .post('/leads')
      .send({
        name: 'Test Lead',
        email: 'test@example.com',
        status: 'New'
      });
    
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('_id');
    expect(res.body.name).toBe('Test Lead');
  });

  test('POST /leads - should fail if email already exists', async () => {
    await Lead.create({ name: 'Existing', email: 'test@example.com' });
    
    const res = await request(app)
      .post('/leads')
      .send({
        name: 'New Lead',
        email: 'test@example.com'
      });
    
    expect(res.statusCode).toEqual(400);
    expect(res.body.error).toBe('Email already exists');
  });

  test('GET /leads - should fetch all leads', async () => {
    await Lead.create([
      { name: 'Lead 1', email: 'lead1@example.com' },
      { name: 'Lead 2', email: 'lead2@example.com' }
    ]);

    const res = await request(app).get('/leads');
    
    expect(res.statusCode).toEqual(200);
    expect(res.body.length).toBe(2);
  });

  test('GET /leads - should search leads by name', async () => {
    await Lead.create([
      { name: 'John Doe', email: 'john@example.com' },
      { name: 'Jane Smith', email: 'jane@example.com' }
    ]);

    const res = await request(app).get('/leads?search=John');
    
    expect(res.statusCode).toEqual(200);
    expect(res.body.length).toBe(1);
    expect(res.body[0].name).toBe('John Doe');
  });

  test('PUT /leads/:id - should update a lead', async () => {
    const lead = await Lead.create({ name: 'Old Name', email: 'old@example.com' });
    
    const res = await request(app)
      .put(`/leads/${lead._id}`)
      .send({ name: 'New Name' });
    
    expect(res.statusCode).toEqual(200);
    expect(res.body.name).toBe('New Name');
  });

  test('DELETE /leads/:id - should delete a lead', async () => {
    const lead = await Lead.create({ name: 'To Delete', email: 'delete@example.com' });
    
    const res = await request(app).delete(`/leads/${lead._id}`);
    
    expect(res.statusCode).toEqual(200);
    const deletedLead = await Lead.findById(lead._id);
    expect(deletedLead).toBeNull();
  });
});
