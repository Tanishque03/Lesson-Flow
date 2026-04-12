
import express from 'express';
import { departments } from '../db/schema.js';
import db from '../db/index.js';

const router = express.Router();

router.get('/', async(req, res) =>{
  try {
    const result = await db.select().from(departments);
    res.status(200).json({data: result});
  } catch (error) {
    res.status(500).json({error: 'Failed to fetch departments'});
  }
});

export default router;