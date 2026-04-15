const request = require('supertest');
const express = require('express');
const { Sequelize } = require('sequelize');

// Проверяем, что sqlite3 установлен
try {
    require('sqlite3');
    console.log('✅ sqlite3 is available');
} catch (e) {
    console.error('❌ sqlite3 is NOT available:', e.message);
}

const app = express();
app.use(express.json());

const sequelize = new Sequelize('sqlite::memory:', {
    logging: false,
    dialect: 'sqlite'
});

const Character = sequelize.define('Character', {
    name: { type: Sequelize.STRING, allowNull: false },
    path: { type: Sequelize.STRING, allowNull: false },
    element: { type: Sequelize.STRING, allowNull: false },
    rarity: { type: Sequelize.INTEGER, validate: { min: 4, max: 5 } }
}, { tableName: 'characters' });

app.get('/api/characters', async (req, res) => {
    const chars = await Character.findAll();
    res.json(chars);
});

app.post('/api/characters', async (req, res) => {
    const newChar = await Character.create(req.body);
    res.json(newChar);
});

app.put('/api/characters/:id', async (req, res) => {
    const char = await Character.findByPk(req.params.id);
    if (!char) return res.status(404).json({ error: 'Not found' });
    await char.update(req.body);
    res.json(char);
});

app.delete('/api/characters/:id', async (req, res) => {
    const char = await Character.findByPk(req.params.id);
    if (!char) return res.status(404).json({ error: 'Not found' });
    await char.destroy();
    res.json({ message: 'Deleted' });
});

beforeAll(async () => {
    await sequelize.sync({ force: true });
});

afterAll(async () => {
    await sequelize.close();
});

describe('Honkai Star Rail CRUD API Tests', () => {
    
    test('GET /api/characters - should return empty array initially', async () => {
        const res = await request(app).get('/api/characters');
        expect(res.statusCode).toBe(200);
        expect(res.body).toEqual([]);
    });

    test('POST /api/characters - should create a new character', async () => {
        const newChar = {
        name: 'Firefly',
        path: 'Destruction',
        element: 'Fire',
        rarity: 5
        };
        const res = await request(app)
        .post('/api/characters')
        .send(newChar);
        expect(res.statusCode).toBe(200);
        expect(res.body.name).toBe('Firefly');
        expect(res.body.rarity).toBe(5);
    });

    test('GET /api/characters - should return created character', async () => {
        const res = await request(app).get('/api/characters');
        expect(res.statusCode).toBe(200);
        expect(res.body.length).toBe(1);
        expect(res.body[0].name).toBe('Firefly');
    });

    test('PUT /api/characters/:id - should update character', async () => {
        const getRes = await request(app).get('/api/characters');
        const id = getRes.body[0].id;
        
        const res = await request(app)
        .put(`/api/characters/${id}`)
        .send({ name: 'Firefly Updated', rarity: 4 });
        expect(res.statusCode).toBe(200);
        expect(res.body.name).toBe('Firefly Updated');
    });

    test('DELETE /api/characters/:id - should delete character', async () => {
        const getRes = await request(app).get('/api/characters');
        const id = getRes.body[0].id;
        
        const res = await request(app).delete(`/api/characters/${id}`);
        expect(res.statusCode).toBe(200);
        expect(res.body.message).toBe('Deleted');
        
        const verifyRes = await request(app).get('/api/characters');
        expect(verifyRes.body.length).toBe(0);
    });

    test('PUT /api/characters/:id - should return 404 for non-existent', async () => {
        const res = await request(app)
        .put('/api/characters/99999')
        .send({ name: 'Ghost' });
        expect(res.statusCode).toBe(404);
    });

    test('DELETE /api/characters/:id - should return 404 for non-existent', async () => {
        const res = await request(app).delete('/api/characters/99999');
        expect(res.statusCode).toBe(404);
    });
    });