-- Add work_status field to employees table
ALTER TABLE employees ADD COLUMN work_status text DEFAULT 'in_office';

-- Add work_status field to pending_employee_requests table  
ALTER TABLE pending_employee_requests ADD COLUMN work_status text DEFAULT 'in_office';