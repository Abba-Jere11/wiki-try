-- Add location field to employees table
ALTER TABLE public.employees ADD COLUMN location text;

-- Update existing employees with sample locations
UPDATE public.employees SET location = 'Abuja Head Office' WHERE department = 'Information Technology';

-- Add some sample location data for diversity
-- (These will be available as options when adding new employees)