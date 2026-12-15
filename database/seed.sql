USE HackSphereDB;
GO

INSERT INTO Users (full_name, email, role) VALUES
('Admin User', 'admin@hacksphere.com', 'Admin'),
('Ali Raza', 'ali@student.com', 'Participant'),
('Sara Khan', 'sara@student.com', 'Participant'),
('Ahmed Noor', 'ahmed@student.com', 'Participant'),
('Hina Malik', 'hina@student.com', 'Participant'),
('Dr. Rehan Ahmed', 'rehan@judge.com', 'Judge'),
('Ms. Ayesha Siddiqui', 'ayesha@judge.com', 'Judge');

INSERT INTO Hackathons (title, theme, start_date, end_date, status) VALUES
('AI Innovation Hackathon 2026', 'Artificial Intelligence', '2026-06-10', '2026-06-12', 'Active'),
('Green Tech Challenge 2026', 'Sustainability', '2026-06-15', '2026-06-17', 'Upcoming');

INSERT INTO Challenges (hackathon_id, title, category, difficulty_level, description) VALUES
(1, 'AI Chatbot for Education', 'Education', 'Medium', 'Build an AI chatbot to help students learn.'),
(1, 'Smart Health Monitoring', 'Healthcare', 'Hard', 'Create a system for health tracking.'),
(2, 'Waste Management App', 'Environment', 'Medium', 'Build a smart waste reporting system.');

INSERT INTO Teams (team_name, hackathon_id, challenge_id, leader_user_id) VALUES
('CodeStorm', 1, 1, 2),
('DataWizards', 1, 2, 3),
('EcoCoders', 2, 3, 4);

INSERT INTO TeamMembers (team_id, user_id, member_role) VALUES
(1, 2, 'Leader'),
(1, 3, 'Frontend Developer'),
(2, 3, 'Leader'),
(2, 4, 'Backend Developer'),
(3, 4, 'Leader'),
(3, 5, 'UI Designer');

INSERT INTO Judges (user_id, expertise) VALUES
(6, 'Artificial Intelligence'),
(7, 'Software Engineering');

INSERT INTO Submissions (team_id, challenge_id, project_title, project_description, github_link, demo_link) VALUES
(1, 1, 'EduBot AI', 'AI chatbot for student learning support.', 'https://github.com/codestorm/edubot', 'https://edubot.demo.com'),
(2, 2, 'HealthTrack AI', 'Smart health monitoring dashboard.', 'https://github.com/datawizards/healthtrack', 'https://healthtrack.demo.com'),
(3, 3, 'EcoReport', 'Waste management reporting platform.', 'https://github.com/ecocoders/ecoreport', 'https://ecoreport.demo.com');

INSERT INTO Scores (submission_id, judge_id, innovation_score, technical_score, presentation_score, feedback) VALUES
(1, 1, 9, 8, 9, 'Excellent educational AI solution.'),
(1, 2, 8, 8, 9, 'Good implementation and presentation.'),
(2, 1, 8, 9, 8, 'Strong technical work.'),
(2, 2, 7, 8, 8, 'Useful healthcare idea.'),
(3, 1, 7, 7, 8, 'Good sustainability concept.'),
(3, 2, 8, 7, 7, 'Nice prototype and clear demo.');

INSERT INTO Sponsors (sponsor_name, sponsor_type, contribution_amount) VALUES
('TechNova Solutions', 'Gold', 100000),
('CodeLab Pakistan', 'Silver', 50000),
('AI Future Hub', 'Bronze', 25000);

INSERT INTO Awards (hackathon_id, team_id, award_title, prize_amount) VALUES
(1, 1, 'Best AI Project', 50000),
(1, 2, 'Best Technical Solution', 30000),
(2, 3, 'Best Green Innovation', 25000);