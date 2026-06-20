import { pgTable, serial, varchar, text, integer, timestamp, boolean, jsonb, decimal } from 'drizzle-orm/pg-core';

export const students = pgTable('students', {
  id: serial('id').primaryKey(),
  nameFr: varchar('name_fr', { length: 100 }).notNull(),
  nameAr: varchar('name_ar', { length: 100 }).notNull(),
  nameEn: varchar('name_en', { length: 100 }).notNull(),
  email: varchar('email', { length: 150 }).notNull().unique(),
  university: varchar('university', { length: 150 }).notNull(),
  level: varchar('level', { length: 20 }).notNull(), // L1, L2, L3, M1, M2
  avatar: varchar('avatar', { length: 10 }).notNull(), // emoji or initials
  interests: jsonb('interests').$type<string[]>().notNull().default([]),
  availability: varchar('availability', { length: 50 }).notNull(),
  bioFr: text('bio_fr'),
  bioAr: text('bio_ar'),
  bioEn: text('bio_en'),
  joinedAt: timestamp('joined_at').defaultNow(),
});

export const faculties = pgTable('faculties', {
  id: serial('id').primaryKey(),
  nameFr: varchar('name_fr', { length: 150 }).notNull(),
  nameAr: varchar('name_ar', { length: 150 }).notNull(),
  nameEn: varchar('name_en', { length: 150 }).notNull(),
  code: varchar('code', { length: 20 }).notNull(),
});

export const modules = pgTable('modules', {
  id: serial('id').primaryKey(),
  nameFr: varchar('name_fr', { length: 150 }).notNull(),
  nameAr: varchar('name_ar', { length: 150 }).notNull(),
  nameEn: varchar('name_en', { length: 150 }).notNull(),
  facultyId: integer('faculty_id').notNull().references(() => faculties.id),
  semester: varchar('semester', { length: 20 }).notNull(), // S1, S2, S3, S4, S5, S6
  degree: varchar('degree', { length: 50 }).notNull(), // Licence, Master
  credits: integer('credits').notNull().default(6),
});

export const resources = pgTable('resources', {
  id: serial('id').primaryKey(),
  titleFr: varchar('title_fr', { length: 200 }).notNull(),
  titleAr: varchar('title_ar', { length: 200 }).notNull(),
  titleEn: varchar('title_en', { length: 200 }).notNull(),
  descriptionFr: text('description_fr'),
  descriptionAr: text('description_ar'),
  descriptionEn: text('description_en'),
  type: varchar('type', { length: 30 }).notNull(), // pdf, summary, practical, exercise, exam, guide
  moduleId: integer('module_id').notNull().references(() => modules.id),
  priceMad: integer('price_mad'), // null = free
  downloadCount: integer('download_count').notNull().default(0),
  creatorId: integer('creator_id').references(() => students.id),
  fileUrl: varchar('file_url', { length: 200 }).notNull().default('#'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const marketplaceProducts = pgTable('marketplace_products', {
  id: serial('id').primaryKey(),
  titleFr: varchar('title_fr', { length: 200 }).notNull(),
  titleAr: varchar('title_ar', { length: 200 }).notNull(),
  titleEn: varchar('title_en', { length: 200 }).notNull(),
  descriptionFr: text('description_fr'),
  descriptionAr: text('description_ar'),
  descriptionEn: text('description_en'),
  priceMad: integer('price_mad').notNull(),
  type: varchar('type', { length: 50 }).notNull(), // summary-pack, exam-pack, bundle, premium
  moduleId: integer('module_id').references(() => modules.id),
  creatorId: integer('creator_id').references(() => students.id),
  salesCount: integer('sales_count').notNull().default(0),
  rating: decimal('rating', { precision: 2, scale: 1 }).notNull().default('4.8'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const purchases = pgTable('purchases', {
  id: serial('id').primaryKey(),
  studentId: integer('student_id').notNull().references(() => students.id),
  productId: integer('product_id').notNull().references(() => marketplaceProducts.id),
  amountMad: integer('amount_mad').notNull(),
  purchasedAt: timestamp('purchased_at').defaultNow(),
});

export const partnerRequests = pgTable('partner_requests', {
  id: serial('id').primaryKey(),
  fromStudentId: integer('from_student_id').notNull().references(() => students.id),
  toStudentId: integer('to_student_id').notNull().references(() => students.id),
  status: varchar('status', { length: 20 }).notNull().default('pending'), // pending, accepted, declined
  sharedModules: jsonb('shared_modules').$type<string[]>().default([]),
  createdAt: timestamp('created_at').defaultNow(),
});

export const savedResources = pgTable('saved_resources', {
  id: serial('id').primaryKey(),
  studentId: integer('student_id').notNull().references(() => students.id),
  resourceId: integer('resource_id').notNull().references(() => resources.id),
  savedAt: timestamp('saved_at').defaultNow(),
});

export const studentModules = pgTable('student_modules', {
  id: serial('id').primaryKey(),
  studentId: integer('student_id').notNull().references(() => students.id),
  moduleId: integer('module_id').notNull().references(() => modules.id),
  progress: integer('progress').notNull().default(65), // 0-100
  completed: boolean('completed').notNull().default(false),
});

export const testimonials = pgTable('testimonials', {
  id: serial('id').primaryKey(),
  studentId: integer('student_id').references(() => students.id),
  quoteFr: text('quote_fr').notNull(),
  quoteAr: text('quote_ar').notNull(),
  quoteEn: text('quote_en').notNull(),
  rating: integer('rating').notNull().default(5),
});

// For creator analytics tracking simple
export const creatorStats = pgTable('creator_stats', {
  id: serial('id').primaryKey(),
  creatorId: integer('creator_id').notNull().references(() => students.id),
  totalRevenue: integer('total_revenue').notNull().default(0),
  totalSales: integer('total_sales').notNull().default(0),
  totalDownloads: integer('total_downloads').notNull().default(0),
});