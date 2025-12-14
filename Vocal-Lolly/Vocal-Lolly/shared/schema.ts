import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Preset parameters schema
const presetParamsSchema = z.object({
  retune: z.number(),
  humanize: z.number(),
  amount: z.number(),
  formant: z.number(),
  drive: z.number(),
  width: z.number(),
  reverb: z.number(),
  highPass: z.boolean(),
  limiter: z.boolean(),
});

export const presets = pgTable("presets", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  params: jsonb("params").notNull().$type<z.infer<typeof presetParamsSchema>>(),
  isUser: boolean("is_user").notNull().default(true),
});

export const insertPresetSchema = createInsertSchema(presets).omit({
  id: true,
}).extend({
  params: presetParamsSchema,
});

export type InsertPreset = z.infer<typeof insertPresetSchema>;
export type Preset = typeof presets.$inferSelect;
