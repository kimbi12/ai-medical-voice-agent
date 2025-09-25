import { integer, pgTable, varchar, text, timestamp } from "drizzle-orm/pg-core";

// USERS TABLE
export const usersTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  email: varchar({ length: 255 }).notNull().unique(),
  credits: integer(),
});

// SESSION CHAT TABLE


export const SessionChatTable = pgTable("session_chat", {
  id: varchar("id", { length: 255 }).primaryKey(),
  userId: varchar("user_id", { length: 255 }).notNull(),
  doctorId: varchar("doctor_id", { length: 255 }).notNull(),

  userName: varchar("user_name", { length: 255 }).notNull().default("unknown"),
  userAge: integer("user_age").notNull().default(0),
  complaints: text("complaints").notNull().default(""),

  agentPrompt: text("agent_prompt").notNull(),
  symptoms: text("symptoms").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
// APPOINTMENTS TABLE (for booking)
export const appointmentsTable = pgTable("appointments", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  userId: varchar("user_id", { length: 255 }).notNull(),         // FK to users (who booked)
  doctorId: varchar("doctor_id", { length: 255 }).notNull(),     // FK to doctors (who the appointment is with)
  datetime: varchar("datetime", { length: 255 }).notNull(),      // Appointment date/time string (you can change to timestamp if preferred)
  email: varchar("email", { length: 255 }).notNull(),            // Contact email for confirmation
  phone: varchar("phone", { length: 20 }),                       // Optional phone number
  createdAt: timestamp("created_at").defaultNow().notNull(),     // Timestamp column
});
