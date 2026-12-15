USE HackSphereDB;
GO

-- 1. CRUD: CREATE
INSERT INTO Hackathons (title, theme, start_date, end_date, status)
VALUES ('Cyber Security Hackathon 2026', 'Cyber Security', '2026-06-20', '2026-06-22', 'Upcoming');

-- 2. CRUD: READ
SELECT * FROM Hackathons;

-- 3. CRUD: UPDATE
UPDATE Hackathons
SET status = 'Active'
WHERE hackathon_id = 3;

-- 4. CRUD: DELETE
DELETE FROM Hackathons
WHERE hackathon_id = 3;

-- 5. INNER JOIN: Teams with Hackathon and Challenge
SELECT 
    t.team_name,
    h.title AS hackathon_title,
    c.title AS challenge_title
FROM Teams t
INNER JOIN Hackathons h ON t.hackathon_id = h.hackathon_id
INNER JOIN Challenges c ON t.challenge_id = c.challenge_id;

-- 6. JOIN: Team Members
SELECT 
    t.team_name,
    u.full_name AS member_name,
    tm.member_role
FROM TeamMembers tm
INNER JOIN Teams t ON tm.team_id = t.team_id
INNER JOIN Users u ON tm.user_id = u.user_id;

-- 7. JOIN: Submissions with Scores
SELECT 
    s.project_title,
    t.team_name,
    j.expertise,
    sc.innovation_score,
    sc.technical_score,
    sc.presentation_score,
    sc.total_score
FROM Scores sc
INNER JOIN Submissions s ON sc.submission_id = s.submission_id
INNER JOIN Teams t ON s.team_id = t.team_id
INNER JOIN Judges j ON sc.judge_id = j.judge_id;

-- 8. AGGREGATE: Average Score per Team
SELECT 
    t.team_name,
    AVG(sc.total_score) AS average_score
FROM Scores sc
INNER JOIN Submissions s ON sc.submission_id = s.submission_id
INNER JOIN Teams t ON s.team_id = t.team_id
GROUP BY t.team_name
ORDER BY average_score DESC;

-- 9. AGGREGATE: Total Teams per Hackathon
SELECT 
    h.title,
    COUNT(t.team_id) AS total_teams
FROM Hackathons h
LEFT JOIN Teams t ON h.hackathon_id = t.hackathon_id
GROUP BY h.title;

-- 10. AGGREGATE: Total Sponsorship Amount
SELECT 
    SUM(contribution_amount) AS total_sponsorship
FROM Sponsors;

-- 11. SUBQUERY: Highest Scoring Team
SELECT 
    t.team_name,
    s.project_title
FROM Teams t
INNER JOIN Submissions s ON t.team_id = s.team_id
WHERE s.submission_id IN (
    SELECT submission_id
    FROM Scores
    GROUP BY submission_id
    HAVING AVG(total_score) = (
        SELECT MAX(avg_score)
        FROM (
            SELECT AVG(total_score) AS avg_score
            FROM Scores
            GROUP BY submission_id
        ) AS score_table
    )
);

-- 12. SUBQUERY: Sponsors Above Average Contribution
SELECT 
    sponsor_name,
    contribution_amount
FROM Sponsors
WHERE contribution_amount > (
    SELECT AVG(contribution_amount)
    FROM Sponsors
);

-- 13. SUBQUERY: Challenges With More Than 1 Team
SELECT 
    title
FROM Challenges
WHERE challenge_id IN (
    SELECT challenge_id
    FROM Teams
    GROUP BY challenge_id
    HAVING COUNT(team_id) >= 1
);

-- 14. VIEW: Leaderboard View
CREATE VIEW LeaderboardView AS
SELECT 
    t.team_name,
    s.project_title,
    c.title AS challenge_title,
    AVG(sc.total_score) AS average_score
FROM Scores sc
INNER JOIN Submissions s ON sc.submission_id = s.submission_id
INNER JOIN Teams t ON s.team_id = t.team_id
INNER JOIN Challenges c ON s.challenge_id = c.challenge_id
GROUP BY t.team_name, s.project_title, c.title;
GO

-- 15. READ VIEW
SELECT * FROM LeaderboardView
ORDER BY average_score DESC;

-- 16. VIEW: Hackathon Summary
CREATE VIEW HackathonSummaryView AS
SELECT 
    h.title AS hackathon_title,
    h.theme,
    COUNT(DISTINCT t.team_id) AS total_teams,
    COUNT(DISTINCT c.challenge_id) AS total_challenges,
    COUNT(DISTINCT sub.submission_id) AS total_submissions
FROM Hackathons h
LEFT JOIN Teams t ON h.hackathon_id = t.hackathon_id
LEFT JOIN Challenges c ON h.hackathon_id = c.hackathon_id
LEFT JOIN Submissions sub ON t.team_id = sub.team_id
GROUP BY h.title, h.theme;
GO

-- 17. READ VIEW
SELECT * FROM HackathonSummaryView;