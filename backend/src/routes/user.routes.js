import express from 'express';
import { eq, getTableColumns } from 'drizzle-orm';
import { users } from '../db/schema.js';
import db from '../db/index.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { role } = req.query;

    const whereClause = role ? eq(users.role, role) : undefined;

    const result = await db
      .select(getTableColumns(users))
      .from(users)
      .where(whereClause);

    res.status(200).json({ data: result, pagination: { total: result.length } });
  } catch (error) {
    console.error('Error: get users', error);
    res.status(500).json({ error: 'Failed to get users' });
  }
});

export default router;