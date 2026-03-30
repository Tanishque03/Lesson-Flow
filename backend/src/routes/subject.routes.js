import express, { Router } from 'express';

import { or, ilike, and, eq, getTableColumns, desc, count } from 'drizzle-orm';
import { departments, subjects } from '../db/schema.js';
import db from '../db/index.js';

const router = express.Router();

//Getting data for the subject lists with optional search
router.get('/', async (req, res) => {
  try {
      const { search, department, page =1 , limit = 10} = req.query;
      
      const currentPage = Math.max(1, parseInt(page));
      const pageSize = Math.max(1, parseInt(limit));

      const offset = (currentPage -1) * pageSize;

      const filterCondition = [];
      if(search) {
        filterCondition.push(
          or(
            ilike(subjects.name, `%${search}%`),
            ilike(subjects.code, `%${search}%`), 
          )
        );
      };

      if(department) {
        filterCondition.push(
          ilike(departments.name, `%${department}%`)
        );
      };

      const whereClause = filterCondition.length > 0 ? and(...filterCondition) : undefined;

      const countResult = await db
        .select({ count: count(subjects.id) })
        .from(subjects)
        .leftJoin(departments, eq(subjects.departmentId, departments.id))
        .where(whereClause); 
        
      const totalCount = countResult[0] ?.count?? 0;

      const subjectList = await db
        .select({...getTableColumns(subjects),
          department: {...getTableColumns(departments) }
        }).from(subjects).leftJoin(departments, eq(subjects.departmentId, departments.id))
        .where(whereClause)
        .orderBy(desc(subjects.createdAt))
        .limit(pageSize)
        .offset(offset);

        res.status(200).json({
          data: subjectList,
          pagination: {
            page: currentPage,
            limit: pageSize,
            total: totalCount,
            totalPages: Math.ceil(totalCount/pageSize)
          }
        })

  } catch (error) {
    console.log("Error: get subjects ", error)
    res.status(500).json({error: 'Failed to get subjects'});
  }
});

export default router;