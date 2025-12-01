-- Add trigger and subquestions columns to journal_entries table
ALTER TABLE journal_entries 
ADD COLUMN trigger TEXT NOT NULL DEFAULT '',
ADD COLUMN subquestions TEXT[] DEFAULT '{}';

-- Remove the default constraint after adding the column
ALTER TABLE journal_entries ALTER COLUMN trigger DROP DEFAULT;