import express from 'express';
import { and, count, desc, eq, getTableColumns, ilike, or } from 'drizzle-orm';
import { classes, subjects, users } from '../db/schema.js';
import db from '../db/index.js';

const router = express.Router();

// GET /api/classes — list with pagination, search, subject and teacher filters
router.get('/', async (req, res) => {
  try {
    const { search, subject, teacher, page = 1, limit = 10 } = req.query;

    const currentPage = Math.max(1, parseInt(page));
    const pageSize = Math.max(1, parseInt(limit));
    const offset = (currentPage - 1) * pageSize;

    const filterCondition = [];

    // filter by class name
    if (search) {
     filterCondition.push(
        or(
          ilike(classes.name, `%${search}%`),
          ilike(users.name, `%${search}%`)
        )
      );
    }

    // filter by subject ID (sent as a number from frontend Select)
    if (subject) filterCondition.push(eq(classes.subjectId, parseInt(subject)));

    // filter by teacher name on the joined users table (not by ID)
    if (teacher) filterCondition.push(ilike(users.name, `%${teacher}%`));

    const whereClause = filterCondition.length > 0 ? and(...filterCondition) : undefined;

    // joins are required in count query too when filtering by teacher name
    // otherwise the whereClause references users.name which doesn't exist without the join
    const countResult = await db
      .select({ count: count(classes.id) })
      .from(classes)
      .leftJoin(subjects, eq(classes.subjectId, subjects.id))
      .leftJoin(users, eq(classes.teacherId, users.id))
      .where(whereClause);

    const totalCount = countResult[0]?.count ?? 0;

    // select only needed columns from subject and teacher to avoid column name collisions
    const classList = await db
      .select({
        ...getTableColumns(classes),
        subject: { id: subjects.id, name: subjects.name },
        teacher: { id: users.id, name: users.name },
      })
      .from(classes)
      .leftJoin(subjects, eq(classes.subjectId, subjects.id))
      .leftJoin(users, eq(classes.teacherId, users.id))
      .where(whereClause)
      .orderBy(desc(classes.createdAt))
      .limit(pageSize)
      .offset(offset);

    res.status(200).json({
      data: classList,
      pagination: {
        page: currentPage,
        limit: pageSize,
        total: totalCount,
        totalPages: Math.ceil(totalCount / pageSize),
      },
    });
  } catch (error) {
    console.error('Error: get classes', error);
    res.status(500).json({ error: 'Failed to get classes' });
  }
});

// POST /api/classes — create a new class
router.post('/', async (req, res) => {
  try {
    const {
      name,
      description,
      subjectId,
      teacherId,
      capacity,
      status,
      schedules,
      bannerUrl,
      bannerCldPubId,
      inviteCode,
    } = req.body;

    const newClass = await db
      .insert(classes)
      .values({
        name,
        description,
        subjectId,
        teacherId,
        capacity,
        status,
        schedules: schedules ?? [],  // default to empty array if not provided
        bannerUrl,
        bannerCldPubId,
        inviteCode,
      })
      .returning();

    res.status(201).json({ data: newClass[0] });
  } catch (error) {
    console.error('Error: create class', error);
    res.status(500).json({ error: 'Failed to create class' });
  }
});

export default router;