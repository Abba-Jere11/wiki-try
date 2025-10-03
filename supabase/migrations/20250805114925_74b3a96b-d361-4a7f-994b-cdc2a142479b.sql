-- Update departments with the new list
DELETE FROM departments;

INSERT INTO departments (name, slug, description, employee_count) VALUES
('ICT', 'ict', 'Information and Communication Technology department responsible for managing IT infrastructure and digital services.', 0),
('Legal', 'legal', 'Legal department providing legal counsel and ensuring regulatory compliance.', 0),
('Technical', 'technical', 'Technical department overseeing engineering and technical operations.', 0),
('Finance', 'finance', 'Finance department managing financial planning, accounting, and budget control.', 0),
('Audit & Control', 'audit-control', 'Audit and Control department ensuring compliance and internal controls.', 0),
('Business/Marketing Development', 'business-marketing-development', 'Business and Marketing Development department driving growth and market expansion.', 0),
('Communication', 'communication', 'Communication department managing internal and external communications.', 0),
('Corporate Service', 'corporate-service', 'Corporate Service department providing administrative and support services.', 0),
('Public Relations', 'public-relations', 'Public Relations department managing public image and media relations.', 0),
('Procurement', 'procurement', 'Procurement department managing purchasing and vendor relationships.', 0),
('Kitchen', 'kitchen', 'Kitchen department managing food services and catering operations.', 0),
('Security', 'security', 'Security department ensuring safety and security of personnel and assets.', 0),
('Steward', 'steward', 'Steward department providing facility management and maintenance services.', 0);