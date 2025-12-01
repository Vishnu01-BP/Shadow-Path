-- Create shadow integration assessments table
CREATE TABLE IF NOT EXISTS "shadow_integration_assessments" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" varchar NOT NULL,
	"self_awareness_score" integer NOT NULL,
	"emotional_regulation_score" integer NOT NULL,
	"relationship_integration_score" integer NOT NULL,
	"inner_critic_work_score" integer NOT NULL,
	"projection_awareness_score" integer NOT NULL,
	"integration_practices_score" integer NOT NULL,
	"overall_score" integer NOT NULL,
	"responses" jsonb NOT NULL,
	"created_at" timestamp DEFAULT now()
);

-- Add foreign key constraint
DO $$ BEGIN
 ALTER TABLE "shadow_integration_assessments" ADD CONSTRAINT "shadow_integration_assessments_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;