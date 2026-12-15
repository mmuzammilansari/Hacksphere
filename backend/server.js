const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { sql, poolPromise } = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("HackSphere backend is running");
});

app.get("/api/test-db", async (req, res) => {
  try {
    const pool = await poolPromise;

    const result = await pool.request().query(`
      SELECT TOP 5 * FROM Users
    `);

    res.json(result.recordset);
  } catch (error) {
    console.error("DB ERROR:", error);

    res.status(500).json({
      message: "Database connection failed",
      error: error.message,
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


app.get("/api/hackathons", async (req, res) => {
  const pool = await poolPromise;
  const result = await pool.request().query("SELECT * FROM Hackathons");
  res.json(result.recordset);
});

app.get("/api/challenges", async (req, res) => {
  const pool = await poolPromise;
  const result = await pool.request().query("SELECT * FROM Challenges");
  res.json(result.recordset);
});

app.get("/api/teams", async (req, res) => {
  const pool = await poolPromise;
  const result = await pool.request().query("SELECT * FROM Teams");
  res.json(result.recordset);
});

app.get("/api/submissions", async (req, res) => {
  const pool = await poolPromise;
  const result = await pool.request().query("SELECT * FROM Submissions");
  res.json(result.recordset);
});
app.get("/api/leaderboard", async (req, res) => {
  try {
    const pool = await poolPromise;

    const result = await pool.request().query(`
      SELECT 
        t.team_name,
        s.project_title,
        AVG(CAST(sc.total_score AS FLOAT)) AS average_score
      FROM Scores sc
      JOIN Submissions s ON sc.submission_id = s.submission_id
      JOIN Teams t ON s.team_id = t.team_id
      GROUP BY t.team_name, s.project_title
      ORDER BY average_score DESC
    `);

    res.json(result.recordset);
  } catch (error) {
    res.status(500).json({
      message: "Leaderboard fetch failed",
      error: error.message,
    });
  }
});

app.get("/api/dashboard", async (req, res) => {
  try {
    const pool = await poolPromise;

    const result = await pool.request().query(`
      SELECT
        (SELECT COUNT(*) FROM Hackathons) AS totalHackathons,
        (SELECT COUNT(*) FROM Challenges) AS totalChallenges,
        (SELECT COUNT(*) FROM Teams) AS totalTeams,
        (SELECT COUNT(*) FROM Submissions) AS totalSubmissions,
        (SELECT COUNT(*) FROM Judges) AS totalJudges,
        (SELECT COUNT(*) FROM Users WHERE role='Participant') AS totalParticipants,
        (SELECT COUNT(*) FROM TeamMemberRequests WHERE status='Pending') AS pendingRequests,
        (SELECT COUNT(*) FROM Scores) AS totalScores
    `);

    res.json(result.recordset[0]);
  } catch (error) {
    res.status(500).json({
      message: "Dashboard fetch failed",
      error: error.message,
    });
  }
});


// CREATE Hackathon
app.post("/api/hackathons", async (req, res) => {
  try {
    const { title, theme, start_date, end_date, status, registration_code } = req.body;
    const pool = await poolPromise;

    await pool.request()
      .input("title", sql.VarChar, title)
      .input("theme", sql.VarChar, theme)
      .input("start_date", sql.Date, start_date)
      .input("end_date", sql.Date, end_date)
      .input("status", sql.VarChar, status)
      .input("registration_code", sql.VarChar, registration_code)
      .query(`
        INSERT INTO Hackathons 
        (title, theme, start_date, end_date, status, registration_code)
        VALUES 
        (@title, @theme, @start_date, @end_date, @status, @registration_code)
      `);

    res.json({ message: "Hackathon created successfully" });
  } catch (error) {
    res.status(500).json({ message: "Create failed", error: error.message });
  }
});

// UPDATE Hackathon
app.put("/api/hackathons/:id", async (req, res) => {
  try {
    const { title, theme, start_date, end_date, status, registration_code } = req.body;
    const pool = await poolPromise;

    await pool.request()
      .input("id", sql.Int, req.params.id)
      .input("title", sql.VarChar, title)
      .input("theme", sql.VarChar, theme)
      .input("start_date", sql.Date, start_date)
      .input("end_date", sql.Date, end_date)
      .input("status", sql.VarChar, status)
      .input("registration_code", sql.VarChar, registration_code)
      .query(`
        UPDATE Hackathons
        SET title=@title,
            theme=@theme,
            start_date=@start_date,
            end_date=@end_date,
            status=@status,
            registration_code=@registration_code
        WHERE hackathon_id=@id
      `);

    res.json({ message: "Hackathon updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Update failed", error: error.message });
  }
});

// DELETE Hackathon
app.delete("/api/hackathons/:id", async (req, res) => {
  try {
    const pool = await poolPromise;

    const check = await pool.request()
      .input("id", sql.Int, req.params.id)
      .query(`
        SELECT COUNT(*) AS linkedCount
        FROM Challenges
        WHERE hackathon_id = @id
      `);

    if (check.recordset[0].linkedCount > 0) {
      return res.status(400).json({
        message: "Cannot delete this hackathon because it has linked challenges."
      });
    }

    await pool.request()
      .input("id", sql.Int, req.params.id)
      .query("DELETE FROM Hackathons WHERE hackathon_id=@id");

    res.json({ message: "Hackathon deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Delete failed", error: error.message });
  }
});


// CREATE Challenge
app.post("/api/challenges", async (req, res) => {
  try {
    const { hackathon_id, title, category, difficulty_level, description } = req.body;
    const pool = await poolPromise;

    await pool.request()
      .input("hackathon_id", sql.Int, hackathon_id)
      .input("title", sql.VarChar, title)
      .input("category", sql.VarChar, category)
      .input("difficulty_level", sql.VarChar, difficulty_level)
      .input("description", sql.VarChar, description)
      .query(`
        INSERT INTO Challenges (hackathon_id, title, category, difficulty_level, description)
        VALUES (@hackathon_id, @title, @category, @difficulty_level, @description)
      `);

    res.json({ message: "Challenge created successfully" });
  } catch (error) {
    res.status(500).json({ message: "Create failed", error: error.message });
  }
});

// UPDATE Challenge
app.put("/api/challenges/:id", async (req, res) => {
  try {
    const { hackathon_id, title, category, difficulty_level, description } = req.body;
    const pool = await poolPromise;

    await pool.request()
      .input("id", sql.Int, req.params.id)
      .input("hackathon_id", sql.Int, hackathon_id)
      .input("title", sql.VarChar, title)
      .input("category", sql.VarChar, category)
      .input("difficulty_level", sql.VarChar, difficulty_level)
      .input("description", sql.VarChar, description)
      .query(`
        UPDATE Challenges
        SET 
          hackathon_id=@hackathon_id,
          title=@title,
          category=@category,
          difficulty_level=@difficulty_level,
          description=@description
        WHERE challenge_id=@id
      `);

    res.json({ message: "Challenge updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Update failed", error: error.message });
  }
});

// DELETE Challenge
app.delete("/api/challenges/:id", async (req, res) => {
  try {
    const pool = await poolPromise;

    const check = await pool.request()
      .input("id", sql.Int, req.params.id)
      .query(`
        SELECT 
          (SELECT COUNT(*) FROM Teams WHERE challenge_id = @id) +
          (SELECT COUNT(*) FROM Submissions WHERE challenge_id = @id)
          AS linkedCount
      `);

    if (check.recordset[0].linkedCount > 0) {
      return res.status(400).json({
        message: "Cannot delete this challenge because it is linked with teams or submissions."
      });
    }

    await pool.request()
      .input("id", sql.Int, req.params.id)
      .query("DELETE FROM Challenges WHERE challenge_id = @id");

    res.json({ message: "Challenge deleted successfully" });
  } catch (error) {
    res.status(500).json({
      message: "Delete failed",
      error: error.message,
    });
  }
});



app.post("/test", (req, res) => {
  console.log(req.body);
  res.json(req.body);
});


app.post("/api/teams", async (req, res) => {
  try {
    const {
      team_name,
      hackathon_id,
      challenge_id,
      leader_user_id,
      registration_code,
    } = req.body;

    const pool = await poolPromise;

    const codeCheck = await pool.request()
      .input("hackathon_id", sql.Int, hackathon_id)
      .input("registration_code", sql.VarChar, registration_code)
      .query(`
        SELECT *
        FROM Hackathons
        WHERE hackathon_id = @hackathon_id
        AND registration_code = @registration_code
      `);

    if (codeCheck.recordset.length === 0) {
      return res.status(400).json({ message: "Invalid registration code" });
    }

    const existingTeam = await pool.request()
      .input("hackathon_id", sql.Int, hackathon_id)
      .input("leader_user_id", sql.Int, leader_user_id)
      .query(`
        SELECT COUNT(*) AS count
        FROM Teams
        WHERE hackathon_id = @hackathon_id
        AND leader_user_id = @leader_user_id
      `);

    if (existingTeam.recordset[0].count > 0) {
      return res.status(400).json({
        message: "You have already created a team for this hackathon",
      });
    }

    await pool.request()
      .input("team_name", sql.VarChar, team_name)
      .input("hackathon_id", sql.Int, hackathon_id)
      .input("challenge_id", sql.Int, challenge_id)
      .input("leader_user_id", sql.Int, leader_user_id)
      .query(`
        INSERT INTO Teams (team_name, hackathon_id, challenge_id, leader_user_id)
        VALUES (@team_name, @hackathon_id, @challenge_id, @leader_user_id)
      `);

    res.json({ message: "Team created successfully" });
  } catch (error) {
    res.status(500).json({ message: "Create failed", error: error.message });
  }
});

app.put("/api/teams/:id", async (req, res) => {
  try {
    const { team_name, hackathon_id, challenge_id, leader_user_id } = req.body;
    const pool = await poolPromise;

    await pool.request()
      .input("id", sql.Int, req.params.id)
      .input("team_name", sql.VarChar, team_name)
      .input("hackathon_id", sql.Int, hackathon_id)
      .input("challenge_id", sql.Int, challenge_id)
      .input("leader_user_id", sql.Int, leader_user_id)
      .query(`
        UPDATE Teams
        SET team_name=@team_name,
            hackathon_id=@hackathon_id,
            challenge_id=@challenge_id,
            leader_user_id=@leader_user_id
        WHERE team_id=@id
      `);

    res.json({ message: "Team updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Update failed", error: error.message });
  }
});

app.delete("/api/teams/:id", async (req, res) => {
  try {
    const pool = await poolPromise;

    const check = await pool.request()
      .input("id", sql.Int, req.params.id)
      .query(`
        SELECT 
          (SELECT COUNT(*) FROM TeamMembers WHERE team_id=@id) +
          (SELECT COUNT(*) FROM Submissions WHERE team_id=@id) +
          (SELECT COUNT(*) FROM Awards WHERE team_id=@id)
          AS linkedCount
      `);

    if (check.recordset[0].linkedCount > 0) {
      return res.status(400).json({
        message: "Cannot delete this team because it has linked members, submissions, or awards."
      });
    }

    await pool.request()
      .input("id", sql.Int, req.params.id)
      .query("DELETE FROM Teams WHERE team_id=@id");

    res.json({ message: "Team deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Delete failed", error: error.message });
  }
});


app.post("/api/submissions", async (req, res) => {
  try {
    const { team_id, challenge_id, project_title, project_description, github_link, demo_link } = req.body;
    const pool = await poolPromise;

    await pool.request()
      .input("team_id", sql.Int, team_id)
      .input("challenge_id", sql.Int, challenge_id)
      .input("project_title", sql.VarChar, project_title)
      .input("project_description", sql.VarChar, project_description)
      .input("github_link", sql.VarChar, github_link)
      .input("demo_link", sql.VarChar, demo_link)
      .query(`
        INSERT INTO Submissions 
        (team_id, challenge_id, project_title, project_description, github_link, demo_link)
        VALUES 
        (@team_id, @challenge_id, @project_title, @project_description, @github_link, @demo_link)
      `);

    res.json({ message: "Submission created successfully" });
  } catch (error) {
    res.status(500).json({ message: "Create failed", error: error.message });
  }
});

app.put("/api/submissions/:id", async (req, res) => {
  try {
    const { team_id, challenge_id, project_title, project_description, github_link, demo_link } = req.body;
    const pool = await poolPromise;

    await pool.request()
      .input("id", sql.Int, req.params.id)
      .input("team_id", sql.Int, team_id)
      .input("challenge_id", sql.Int, challenge_id)
      .input("project_title", sql.VarChar, project_title)
      .input("project_description", sql.VarChar, project_description)
      .input("github_link", sql.VarChar, github_link)
      .input("demo_link", sql.VarChar, demo_link)
      .query(`
        UPDATE Submissions
        SET team_id=@team_id,
            challenge_id=@challenge_id,
            project_title=@project_title,
            project_description=@project_description,
            github_link=@github_link,
            demo_link=@demo_link
        WHERE submission_id=@id
      `);

    res.json({ message: "Submission updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Update failed", error: error.message });
  }
});

app.delete("/api/submissions/:id", async (req, res) => {
  try {
    const pool = await poolPromise;

    const check = await pool.request()
      .input("id", sql.Int, req.params.id)
      .query("SELECT COUNT(*) AS linkedCount FROM Scores WHERE submission_id=@id");

    if (check.recordset[0].linkedCount > 0) {
      return res.status(400).json({
        message: "Cannot delete this submission because it has linked scores."
      });
    }

    await pool.request()
      .input("id", sql.Int, req.params.id)
      .query("DELETE FROM Submissions WHERE submission_id=@id");

    res.json({ message: "Submission deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Delete failed", error: error.message });
  }
});




app.get("/api/scores", async (req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request().query("SELECT * FROM Scores");
    res.json(result.recordset);
  } catch (error) {
    res.status(500).json({ message: "Fetch failed", error: error.message });
  }
});

app.post("/api/scores", async (req, res) => {
  try {
    const { submission_id, judge_id, innovation_score, technical_score, presentation_score, feedback } = req.body;
    const pool = await poolPromise;
    const duplicate = await pool.request()
      .input("submission_id", sql.Int, submission_id)
      .input("judge_id", sql.Int, judge_id)
      .query(`
    SELECT COUNT(*) AS count
    FROM Scores
    WHERE submission_id=@submission_id
    AND judge_id=@judge_id
  `);

    if (duplicate.recordset[0].count > 0) {
      return res.status(400).json({
        message: "You have already scored this submission"
      });
    }
    await pool.request()
      .input("submission_id", sql.Int, submission_id)
      .input("judge_id", sql.Int, judge_id)
      .input("innovation_score", sql.Int, innovation_score)
      .input("technical_score", sql.Int, technical_score)
      .input("presentation_score", sql.Int, presentation_score)
      .input("feedback", sql.VarChar, feedback)
      .query(`
        INSERT INTO Scores 
        (submission_id, judge_id, innovation_score, technical_score, presentation_score, feedback)
        VALUES 
        (@submission_id, @judge_id, @innovation_score, @technical_score, @presentation_score, @feedback)
      `);

    res.json({ message: "Score added successfully" });
  } catch (error) {
    res.status(500).json({ message: "Create failed", error: error.message });
  }
});

app.put("/api/scores/:id", async (req, res) => {
  try {
    const { submission_id, judge_id, innovation_score, technical_score, presentation_score, feedback } = req.body;
    const pool = await poolPromise;

    await pool.request()
      .input("id", sql.Int, req.params.id)
      .input("submission_id", sql.Int, submission_id)
      .input("judge_id", sql.Int, judge_id)
      .input("innovation_score", sql.Int, innovation_score)
      .input("technical_score", sql.Int, technical_score)
      .input("presentation_score", sql.Int, presentation_score)
      .input("feedback", sql.VarChar, feedback)
      .query(`
        UPDATE Scores
        SET submission_id=@submission_id,
            judge_id=@judge_id,
            innovation_score=@innovation_score,
            technical_score=@technical_score,
            presentation_score=@presentation_score,
            feedback=@feedback
        WHERE score_id=@id
      `);

    res.json({ message: "Score updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Update failed", error: error.message });
  }
});

app.delete("/api/scores/:id", async (req, res) => {
  try {
    const pool = await poolPromise;

    await pool.request()
      .input("id", sql.Int, req.params.id)
      .query("DELETE FROM Scores WHERE score_id=@id");

    res.json({ message: "Score deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Delete failed", error: error.message });
  }
});



app.get("/api/team-members", async (req, res) => {
  const pool = await poolPromise;
  const result = await pool.request().query("SELECT * FROM TeamMembers");
  res.json(result.recordset);
});

app.post("/api/team-member-requests", async (req, res) => {
  try {
    const { team_id, requested_user_id, requested_by_user_id, member_role } = req.body;
    const pool = await poolPromise;

    if (Number(requested_user_id) === Number(requested_by_user_id)) {
      return res.status(400).json({
        message: "You cannot add yourself as a team member",
      });
    }

    const teamSize = await pool.request()
      .input("team_id", sql.Int, team_id)
      .query(`
        SELECT 
          1 + (SELECT COUNT(*) FROM TeamMembers WHERE team_id = @team_id)
          AS currentSize
      `);

    if (teamSize.recordset[0].currentSize >= 4) {
      return res.status(400).json({
        message: "Team size limit reached. Maximum 4 members allowed.",
      });
    }

    const alreadyMember = await pool.request()
      .input("team_id", sql.Int, team_id)
      .input("requested_user_id", sql.Int, requested_user_id)
      .query(`
        SELECT COUNT(*) AS count
        FROM TeamMembers
        WHERE team_id = @team_id
        AND user_id = @requested_user_id
      `);

    if (alreadyMember.recordset[0].count > 0) {
      return res.status(400).json({
        message: "This user is already a member of this team",
      });
    }

    const duplicateRequest = await pool.request()
      .input("team_id", sql.Int, team_id)
      .input("requested_user_id", sql.Int, requested_user_id)
      .query(`
        SELECT COUNT(*) AS count
        FROM TeamMemberRequests
        WHERE team_id = @team_id
        AND requested_user_id = @requested_user_id
        AND status = 'Pending'
      `);

    if (duplicateRequest.recordset[0].count > 0) {
      return res.status(400).json({
        message: "A pending request already exists for this user",
      });
    }

    await pool.request()
      .input("team_id", sql.Int, team_id)
      .input("requested_user_id", sql.Int, requested_user_id)
      .input("requested_by_user_id", sql.Int, requested_by_user_id)
      .input("member_role", sql.VarChar, member_role)
      .query(`
        INSERT INTO TeamMemberRequests
        (team_id, requested_user_id, requested_by_user_id, member_role)
        VALUES
        (@team_id, @requested_user_id, @requested_by_user_id, @member_role)
      `);

    res.json({ message: "Member request sent successfully" });
  } catch (error) {
    res.status(500).json({ message: "Request failed", error: error.message });
  }
});

app.delete("/api/team-members/:id", async (req, res) => {
  try {
    const pool = await poolPromise;

    await pool.request()
      .input("id", sql.Int, req.params.id)
      .query("DELETE FROM TeamMembers WHERE member_id=@id");

    res.json({ message: "Team member deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Delete failed", error: error.message });
  }
});




//register ki api
app.post("/api/register", async (req, res) => {
  try {
    const { full_name, email, password, role } = req.body;

    const pool = await poolPromise;

    const existingUser = await pool.request()
      .input("email", sql.VarChar, email)
      .query(`
        SELECT *
        FROM Users
        WHERE email = @email
      `);

    if (existingUser.recordset.length > 0) {
      return res.status(400).json({
        message: "Email already exists"
      });
    }

    await pool.request()
      .input("full_name", sql.VarChar, full_name)
      .input("email", sql.VarChar, email)
      .input("password", sql.VarChar, password)
      .input("role", sql.VarChar, role)
      .query(`
        INSERT INTO Users
        (full_name, email, password, role)
        VALUES
        (@full_name, @email, @password, @role)
      `);

    res.json({
      message: "User registered successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});



//login apii
app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const pool = await poolPromise;

    const result = await pool.request()
      .input("email", sql.VarChar, email)
      .input("password", sql.VarChar, password)
      .query(`
        SELECT *
        FROM Users
        WHERE email=@email
        AND password=@password
      `);

    if (result.recordset.length === 0) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    res.json({
      message: "Login successful",
      user: result.recordset[0]
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


app.get("/api/users", async (req, res) => {
  try {
    const pool = await poolPromise;

    const result = await pool.request().query(`
      SELECT user_id, full_name, email, role
      FROM Users
      ORDER BY user_id DESC
    `);

    res.json(result.recordset);
  } catch (error) {
    res.status(500).json({
      message: "Fetch users failed",
      error: error.message,
    });
  }
});

// ===================== GET ALL JUDGES =====================
app.get("/api/judges", async (req, res) => {
  try {
    const pool = await poolPromise;

    const result = await pool.request().query(`
      SELECT
        j.judge_id,
        j.user_id,
        j.expertise,
        u.full_name,
        u.email,
        u.role
      FROM Judges j
      LEFT JOIN Users u
        ON j.user_id = u.user_id
      ORDER BY j.judge_id DESC
    `);

    res.json(result.recordset);
  } catch (error) {
    console.error("GET JUDGES ERROR:", error);

    res.status(500).json({
      message: "Fetch judges failed",
      error: error.message,
    });
  }
});


// ===================== GET JUDGE USERS =====================
app.get("/api/judge-users", async (req, res) => {
  try {
    const pool = await poolPromise;

    const result = await pool.request().query(`
      SELECT
        user_id,
        full_name,
        email,
        role
      FROM Users
      WHERE role = 'Judge'
      ORDER BY full_name
    `);

    res.json(result.recordset);
  } catch (error) {
    console.error("GET JUDGE USERS ERROR:", error);

    res.status(500).json({
      message: "Fetch judge users failed",
      error: error.message,
    });
  }
});


// ===================== ADD JUDGE =====================
app.post("/api/judges", async (req, res) => {
  try {
    const { user_id, expertise } = req.body;

    const pool = await poolPromise;

    const existingJudge = await pool.request()
      .input("user_id", sql.Int, user_id)
      .query(`
        SELECT *
        FROM Judges
        WHERE user_id = @user_id
      `);

    if (existingJudge.recordset.length > 0) {
      return res.status(400).json({
        message: "Judge already exists"
      });
    }

    await pool.request()
      .input("user_id", sql.Int, user_id)
      .input("expertise", sql.VarChar, expertise)
      .query(`
        INSERT INTO Judges (user_id, expertise)
        VALUES (@user_id, @expertise)
      `);

    res.json({
      message: "Judge added successfully"
    });

  } catch (error) {
    console.error("ADD JUDGE ERROR:", error);

    res.status(500).json({
      message: error.message
    });
  }
});


// ===================== UPDATE JUDGE =====================
app.put("/api/judges/:id", async (req, res) => {
  try {
    const { user_id, expertise } = req.body;

    const pool = await poolPromise;

    await pool.request()
      .input("judge_id", sql.Int, req.params.id)
      .input("user_id", sql.Int, user_id)
      .input("expertise", sql.VarChar, expertise)
      .query(`
        UPDATE Judges
        SET
          user_id = @user_id,
          expertise = @expertise
        WHERE judge_id = @judge_id
      `);

    res.json({
      message: "Judge updated successfully"
    });

  } catch (error) {
    console.error("UPDATE JUDGE ERROR:", error);

    res.status(500).json({
      message: error.message
    });
  }
});


// ===================== DELETE JUDGE =====================
app.delete("/api/judges/:id", async (req, res) => {
  try {
    const pool = await poolPromise;

    const judgeId = req.params.id;

    const scoreCheck = await pool.request()
      .input("judge_id", sql.Int, judgeId)
      .query(`
        SELECT COUNT(*) AS total
        FROM Scores
        WHERE judge_id = @judge_id
      `);

    if (scoreCheck.recordset[0].total > 0) {
      return res.status(400).json({
        message: "Cannot delete judge because scores are linked."
      });
    }

    await pool.request()
      .input("judge_id", sql.Int, judgeId)
      .query(`
        DELETE FROM Judges
        WHERE judge_id = @judge_id
      `);

    res.json({
      message: "Judge deleted successfully"
    });

  } catch (error) {
    console.error("DELETE JUDGE ERROR:", error);

    res.status(500).json({
      message: error.message
    });
  }
});


app.post("/api/team-member-requests", async (req, res) => {
  try {
    const { team_id, requested_user_id, requested_by_user_id, member_role } = req.body;
    const pool = await poolPromise;

    await pool.request()
      .input("team_id", sql.Int, team_id)
      .input("requested_user_id", sql.Int, requested_user_id)
      .input("requested_by_user_id", sql.Int, requested_by_user_id)
      .input("member_role", sql.VarChar, member_role)
      .query(`
        INSERT INTO TeamMemberRequests
        (team_id, requested_user_id, requested_by_user_id, member_role)
        VALUES
        (@team_id, @requested_user_id, @requested_by_user_id, @member_role)
      `);

    res.json({ message: "Member request sent successfully" });
  } catch (error) {
    res.status(500).json({ message: "Request failed", error: error.message });
  }
});

app.get("/api/member-requests/:userId", async (req, res) => {
  try {
    const pool = await poolPromise;

    const result = await pool.request()
      .input("userId", sql.Int, req.params.userId)
      .query(`
        SELECT 
          r.request_id,
          r.team_id,
          t.team_name,
          r.requested_user_id,
          r.requested_by_user_id,
          u.full_name AS requested_by_name,
          r.member_role,
          r.status,
          r.created_at
        FROM TeamMemberRequests r
        JOIN Teams t ON r.team_id = t.team_id
        JOIN Users u ON r.requested_by_user_id = u.user_id
        WHERE r.requested_user_id = @userId
        ORDER BY r.created_at DESC
      `);

    res.json(result.recordset);
  } catch (error) {
    res.status(500).json({ message: "Fetch requests failed", error: error.message });
  }
});

app.put("/api/member-requests/:id/accept", async (req, res) => {
  try {
    const pool = await poolPromise;
    const requestId = req.params.id;

    const requestResult = await pool.request()
      .input("id", sql.Int, requestId)
      .query(`
        SELECT *
        FROM TeamMemberRequests
        WHERE request_id = @id AND status = 'Pending'
      `);

    if (requestResult.recordset.length === 0) {
      return res.status(400).json({ message: "Request not found or already processed" });
    }

    const request = requestResult.recordset[0];

    await pool.request()
      .input("team_id", sql.Int, request.team_id)
      .input("user_id", sql.Int, request.requested_user_id)
      .input("member_role", sql.VarChar, request.member_role)
      .query(`
        INSERT INTO TeamMembers (team_id, user_id, member_role)
        VALUES (@team_id, @user_id, @member_role)
      `);

    await pool.request()
      .input("id", sql.Int, requestId)
      .query(`
        UPDATE TeamMemberRequests
        SET status = 'Accepted'
        WHERE request_id = @id
      `);

    res.json({ message: "Request accepted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Accept failed", error: error.message });
  }
});

app.put("/api/member-requests/:id/reject", async (req, res) => {
  try {
    const pool = await poolPromise;

    await pool.request()
      .input("id", sql.Int, req.params.id)
      .query(`
        UPDATE TeamMemberRequests
        SET status = 'Rejected'
        WHERE request_id = @id AND status = 'Pending'
      `);

    res.json({ message: "Request rejected successfully" });
  } catch (error) {
    res.status(500).json({ message: "Reject failed", error: error.message });
  }
});