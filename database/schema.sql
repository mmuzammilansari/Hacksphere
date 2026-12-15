USE HackSphereDB;
GO

CREATE TABLE Users (
    user_id INT IDENTITY(1,1) PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    role VARCHAR(30) NOT NULL CHECK (role IN ('Admin', 'Participant', 'Judge'))
);

CREATE TABLE Hackathons (
    hackathon_id INT IDENTITY(1,1) PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    theme VARCHAR(100),
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    status VARCHAR(30) DEFAULT 'Upcoming'
);

CREATE TABLE Challenges (
    challenge_id INT IDENTITY(1,1) PRIMARY KEY,
    hackathon_id INT NOT NULL,
    title VARCHAR(150) NOT NULL,
    category VARCHAR(100),
    difficulty_level VARCHAR(30),
    description VARCHAR(500),
    FOREIGN KEY (hackathon_id) REFERENCES Hackathons(hackathon_id)
);

CREATE TABLE Teams (
    team_id INT IDENTITY(1,1) PRIMARY KEY,
    team_name VARCHAR(100) NOT NULL,
    hackathon_id INT NOT NULL,
    challenge_id INT NOT NULL,
    leader_user_id INT NOT NULL,
    registration_date DATE DEFAULT GETDATE(),
    FOREIGN KEY (hackathon_id) REFERENCES Hackathons(hackathon_id),
    FOREIGN KEY (challenge_id) REFERENCES Challenges(challenge_id),
    FOREIGN KEY (leader_user_id) REFERENCES Users(user_id)
);

CREATE TABLE TeamMembers (
    member_id INT IDENTITY(1,1) PRIMARY KEY,
    team_id INT NOT NULL,
    user_id INT NOT NULL,
    member_role VARCHAR(50),
    FOREIGN KEY (team_id) REFERENCES Teams(team_id),
    FOREIGN KEY (user_id) REFERENCES Users(user_id)
);

CREATE TABLE Judges (
    judge_id INT IDENTITY(1,1) PRIMARY KEY,
    user_id INT NOT NULL,
    expertise VARCHAR(100),
    FOREIGN KEY (user_id) REFERENCES Users(user_id)
);

CREATE TABLE Submissions (
    submission_id INT IDENTITY(1,1) PRIMARY KEY,
    team_id INT NOT NULL,
    challenge_id INT NOT NULL,
    project_title VARCHAR(150) NOT NULL,
    project_description VARCHAR(500),
    github_link VARCHAR(255),
    demo_link VARCHAR(255),
    submission_date DATE DEFAULT GETDATE(),
    FOREIGN KEY (team_id) REFERENCES Teams(team_id),
    FOREIGN KEY (challenge_id) REFERENCES Challenges(challenge_id)
);

CREATE TABLE Scores (
    score_id INT IDENTITY(1,1) PRIMARY KEY,
    submission_id INT NOT NULL,
    judge_id INT NOT NULL,
    innovation_score INT CHECK (innovation_score BETWEEN 0 AND 10),
    technical_score INT CHECK (technical_score BETWEEN 0 AND 10),
    presentation_score INT CHECK (presentation_score BETWEEN 0 AND 10),
    feedback VARCHAR(500),
    total_score AS (innovation_score + technical_score + presentation_score),
    FOREIGN KEY (submission_id) REFERENCES Submissions(submission_id),
    FOREIGN KEY (judge_id) REFERENCES Judges(judge_id)
);

CREATE TABLE Sponsors (
    sponsor_id INT IDENTITY(1,1) PRIMARY KEY,
    sponsor_name VARCHAR(100) NOT NULL,
    sponsor_type VARCHAR(50),
    contribution_amount DECIMAL(10,2)
);

CREATE TABLE Awards (
    award_id INT IDENTITY(1,1) PRIMARY KEY,
    hackathon_id INT NOT NULL,
    team_id INT NOT NULL,
    award_title VARCHAR(100),
    prize_amount DECIMAL(10,2),
    FOREIGN KEY (hackathon_id) REFERENCES Hackathons(hackathon_id),
    FOREIGN KEY (team_id) REFERENCES Teams(team_id)
);