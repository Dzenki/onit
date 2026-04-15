import { Router } from 'express';
import Character from '../models/character.js';

const router = Router();

router.get('/', async (req, res) => {
    const chars = await Character.findAll();
    res.json(chars);
});

router.post('/', async (req, res) => {
    const newChar = await Character.create(req.body);
    res.json(newChar);
});

router.put('/:id', async (req, res) => {
    const char = await Character.findByPk(req.params.id);
    if (!char) return res.status(404).json({ error: 'Not found' });
    await char.update(req.body);
    res.json(char);
});

router.delete('/:id', async (req, res) => {
    const char = await Character.findByPk(req.params.id);
    if (!char) return res.status(404).json({ error: 'Not found' });
    await char.destroy();
    res.json({ message: 'Deleted' });
});

export default router;