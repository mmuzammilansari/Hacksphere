import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import CustomCursor from "./components/effects/CustomCursor";

import LandingPage from "./pages/Landing";
import Leaderboard from "./pages/Leaderboard";
import Login from "./pages/Login";
import Register from "./pages/Register";

import AdminDashboard from "./pages/AdminDashboard";
import AdminHackathons from "./pages/AdminHackathons";
import AdminChallenges from "./pages/AdminChallenges";
import AdminTeams from "./pages/AdminTeams";
import AdminSubmissions from "./pages/AdminSubmissions";
import AdminScores from "./pages/AdminScores";
import Judges from "./pages/Judges";

import ParticipantDashboard from "./pages/ParticipantDashboard";
import ParticipantHackathons from "./pages/ParticipantHackathons";
import ParticipantTeam from "./pages/ParticipantTeam";
import ParticipantTeamMembers from "./pages/ParticipantTeamMembers";
import ParticipantMyTeams from "./pages/ParticipantMyTeams";
import ParticipantSubmission from "./pages/ParticipantSubmission";
import ParticipantMySubmissions from "./pages/ParticipantMySubmissions";
import ParticipantRequests from "./pages/ParticipantRequests";

import JudgeDashboard from "./pages/JudgeDashboard";
import JudgeSubmissions from "./pages/JudgeSubmissions";
import JudgeScores from "./pages/JudgeScores";

export default function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#07111f",
            color: "#e5faff",
            border: "1px solid rgba(45,212,191,.25)",
            boxShadow: "0 18px 60px rgba(0,0,0,.35)",
          },
        }}
      />

      <div className="app-shell">
        <CustomCursor />

        <div className="page-content">
          <Navbar />

          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRole="Admin">
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/hackathons"
              element={
                <ProtectedRoute allowedRole="Admin">
                  <AdminHackathons />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/challenges"
              element={
                <ProtectedRoute allowedRole="Admin">
                  <AdminChallenges />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/teams"
              element={
                <ProtectedRoute allowedRole="Admin">
                  <AdminTeams />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/submissions"
              element={
                <ProtectedRoute allowedRole="Admin">
                  <AdminSubmissions />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/scores"
              element={
                <ProtectedRoute allowedRole="Admin">
                  <AdminScores />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/judges"
              element={
                <ProtectedRoute allowedRole="Admin">
                  <Judges />
                </ProtectedRoute>
              }
            />

            <Route
              path="/participant"
              element={
                <ProtectedRoute allowedRole="Participant">
                  <ParticipantDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/participant/hackathons"
              element={
                <ProtectedRoute allowedRole="Participant">
                  <ParticipantHackathons />
                </ProtectedRoute>
              }
            />
            <Route
              path="/participant/team"
              element={
                <ProtectedRoute allowedRole="Participant">
                  <ParticipantTeam />
                </ProtectedRoute>
              }
            />
            <Route
              path="/participant/team-members"
              element={
                <ProtectedRoute allowedRole="Participant">
                  <ParticipantTeamMembers />
                </ProtectedRoute>
              }
            />
            <Route
              path="/participant/my-teams"
              element={
                <ProtectedRoute allowedRole="Participant">
                  <ParticipantMyTeams />
                </ProtectedRoute>
              }
            />
            <Route
              path="/participant/submission"
              element={
                <ProtectedRoute allowedRole="Participant">
                  <ParticipantSubmission />
                </ProtectedRoute>
              }
            />
            <Route
              path="/participant/my-submissions"
              element={
                <ProtectedRoute allowedRole="Participant">
                  <ParticipantMySubmissions />
                </ProtectedRoute>
              }
            />
            <Route
              path="/participant/requests"
              element={
                <ProtectedRoute allowedRole="Participant">
                  <ParticipantRequests />
                </ProtectedRoute>
              }
            />

            <Route
              path="/judge"
              element={
                <ProtectedRoute allowedRole="Judge">
                  <JudgeDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/judge/submissions"
              element={
                <ProtectedRoute allowedRole="Judge">
                  <JudgeSubmissions />
                </ProtectedRoute>
              }
            />
            <Route
              path="/judge/scores"
              element={
                <ProtectedRoute allowedRole="Judge">
                  <JudgeScores />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}