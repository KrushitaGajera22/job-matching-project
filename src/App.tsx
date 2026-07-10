import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/auth/Login";
import AdminDashboard from "./pages/admin/Dashboard";
import RecruiterDashboard from "./pages/recruiter/Dashboard";
import CandidateDashboard from "./pages/candidate/Dashboard";
import MainLayout from "./layouts/MainLayout";
import ProtectedRoute from "./routes/ProtectedRoute";
import RoleRoute from "./routes/RoleRoute";
import { Role } from "./types/auth";
import Jobs from "./pages/recruiter/jobs/Jobs";
import CreateJob from "./pages/recruiter/jobs/CreateJob";
import JobDetails from "./pages/recruiter/jobs/JobDetails";
import EditJob from "./pages/recruiter/jobs/EditJob";
import Profile from "./pages/recruiter/jobs/profile/Profile";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import MatchedCandidates from "./pages/recruiter/matches/MatchedCandidates";
import Resume from "./pages/candidate/Resume";
import CandidateProfile from "./pages/candidate/CandidateProfile";
import CandidateSkills from "./pages/candidate/CandidateSkills";
import CandidateJobDetails from "./pages/candidate/CandidateJobDetails";
import PublicRoute from "./routes/PublicRoute";
import CandidateJobs from "./pages/candidate/CandidateJobs";
import Recruiters from "./pages/admin/recruiters/Recruiter";
import RecruiterDetails from "./pages/admin/recruiters/RecruiterDetails";
import RecruiterJobDetails from "./pages/admin/recruiters/RecruiterJobDetails";
import Candidates from "./pages/admin/candidates/Candidates";
import CandidateDetails from "./pages/admin/candidates/CandidateDetails";
import AdminProfile from "./pages/admin/profile/AdminProfile";
import Skills from "./pages/admin/skills/Skills";
import Register from "./pages/auth/Register";

function App() {
  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />

      <Routes>
        <Route element={<PublicRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route element={<RoleRoute allowedRoles={[Role.ADMIN]} />}>
              <Route path="/admin">
                <Route index element={<AdminDashboard />} />
                <Route path="profile" element={<AdminProfile />} />
                <Route path="recruiters" element={<Recruiters />} />
                <Route path="recruiters/:id" element={<RecruiterDetails />} />
                <Route
                  path="/admin/jobs/:id"
                  element={<RecruiterJobDetails />}
                />
                <Route path="candidates" element={<Candidates />} />
                <Route
                  path="/admin/candidates/:id"
                  element={<CandidateDetails />}
                />
                <Route path="/admin/skills" element={<Skills />} />
              </Route>
            </Route>

            <Route element={<RoleRoute allowedRoles={[Role.RECRUITER]} />}>
              <Route path="/recruiter">
                <Route index element={<RecruiterDashboard />} />
                <Route path="profile" element={<Profile />} />
                <Route path="matches" element={<MatchedCandidates />} />
                <Route path="jobs">
                  <Route index element={<Jobs />} />
                  <Route path="create" element={<CreateJob />} />
                  <Route path=":id" element={<JobDetails />} />
                  <Route path=":id/edit" element={<EditJob />} />
                </Route>
              </Route>
            </Route>

            <Route element={<RoleRoute allowedRoles={[Role.CANDIDATE]} />}>
              <Route path="/candidate">
                <Route index element={<CandidateDashboard />} />
                <Route path="profile" element={<CandidateProfile />} />
                <Route path="resume" element={<Resume />} />
                <Route path="skills" element={<CandidateSkills />} />
                <Route path="jobs/:id" element={<CandidateJobDetails />} />
                <Route path="jobs" element={<CandidateJobs />} />
              </Route>
            </Route>
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </>
  );
}

export default App;
