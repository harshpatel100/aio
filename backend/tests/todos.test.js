const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../src/server');
const Todo = require('../src/models/Todo');

beforeAll(async () => {
  await mongoose.connect(process.env.MONGODB_URI_TEST || 'mongodb://localhost:27017/todoapp-test');
});

afterEach(async () => {
  await Todo.deleteMany();
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe('Todo API', () => {
  it('should create a new todo', async () => {
    const res = await request(app)
      .post('/api/todos')
      .send({
        title: 'Test Todo',
        description: 'Test Description',
        priority: 'high'
      });
    
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('_id');
    expect(res.body.title).toBe('Test Todo');
  });

  it('should get all todos', async () => {
    await Todo.create({ title: 'Test Todo 1' });
    await Todo.create({ title: 'Test Todo 2' });

    const res = await request(app).get('/api/todos');
    
    expect(res.statusCode).toEqual(200);
    expect(res.body.length).toBe(2);
  });
});