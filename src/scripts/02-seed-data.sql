-- Insert sample projects (replace 'user123' with actual user IDs)
INSERT INTO projects (name, description, color, user_id) VALUES
('Website Redesign', 'Complete overhaul of company website with modern design', '#3b82f6', 'user123'),
('Mobile App Development', 'Build cross-platform mobile application', '#10b981', 'user123'),
('Marketing Campaign', 'Q1 marketing campaign for product launch', '#f59e0b', 'user123')
ON CONFLICT DO NOTHING;

-- Insert sample tasks
INSERT INTO tasks (title, description, status, priority, project_id, user_id) VALUES
('Design Homepage', 'Create wireframes and mockups for new homepage', 'todo', 'high', 1, 'user123'),
('Setup Development Environment', 'Configure React Native development setup', 'in-progress', 'medium', 2, 'user123'),
('Create Social Media Content', 'Design posts for Instagram and Twitter', 'completed', 'low', 3, 'user123'),
('Implement User Authentication', 'Add login and signup functionality', 'todo', 'high', 2, 'user123'),
('Content Strategy Planning', 'Plan content calendar for next quarter', 'in-progress', 'medium', 3, 'user123')
ON CONFLICT DO NOTHING;
