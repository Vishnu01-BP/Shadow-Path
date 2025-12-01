-- Create flow_sessions table
CREATE TABLE IF NOT EXISTS "flow_sessions" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" varchar NOT NULL,
	"session_id" varchar NOT NULL,
	"flow_data" jsonb NOT NULL,
	"ai_insights" jsonb,
	"is_complete" boolean DEFAULT false,
	"emotion" varchar,
	"trigger" text,
	"intensity" integer,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now(),
	CONSTRAINT "flow_sessions_session_id_unique" UNIQUE("session_id")
);

-- Add foreign key constraint
ALTER TABLE "flow_sessions" ADD CONSTRAINT "flow_sessions_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE no action ON UPDATE no action;

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS "flow_sessions_user_id_idx" ON "flow_sessions" ("user_id");
CREATE INDEX IF NOT EXISTS "flow_sessions_created_at_idx" ON "flow_sessions" ("created_at");