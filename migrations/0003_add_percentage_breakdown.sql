-- Add percentage breakdown column to assessments table
ALTER TABLE assessments ADD COLUMN percentage_breakdown JSONB;