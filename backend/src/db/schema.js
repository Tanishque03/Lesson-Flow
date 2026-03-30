import { relations } from "drizzle-orm";
import { integer, varchar, timestamp } from "drizzle-orm/pg-core";

const { pgTable } = require("drizzle-orm/pg-core");

const timestamps = {
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull()
}

export const departments = pgTable('departments', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  code: varchar('code', {length:50}).notNull().unique(),
  name: varchar('name', {length:255}).notNull(),
  description: varchar('description', {length:255}),
  ...timestamps
})

export const subjects = pgTable('subjects', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  departmentId: integer('department_id')
    .notNull()
    .references(() => departments.id, { onDelete: 'restrict' }),
  code: varchar('code', { length: 50 }).notNull().unique(),
  name: varchar('name', { length: 255 }).notNull(),
  description: varchar('description', { length: 255 }),
  ...timestamps
});

export const departmentRelations = relations(departments, ({many}) => ({subjects: many(subjects)}));

export const subjectRelations = relations(subjects, ({ one }) => ({
  department: one(departments, {
    fields: [subjects.departmentId],
    references: [departments.id],
  }),
}));

// const users = pgTable("users", {
//   id: serial("id").primaryKey(),
//   name: text("name"),
//   email: text("email").unique(),
// });

// module.exports = { users };