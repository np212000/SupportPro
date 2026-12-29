
import { Routes, Route, Navigate } from "react-router-dom";
import { useApp } from "./context/AppContext";

import DashboardLayout from "./layout/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Tickets from "./pages/Tickets";
import Customers from "./pages/Customers";
import Agents from "./pages/Agents";
import LiveChat from "./pages/LiveChat";
import KnowledgeBase from "./pages/KnowledgeBase";
import Analytics from "./pages/Analytics";
import Feedback from "./pages/Feedback";
import Reports from "./pages/Reports";

// We'll create these two pages in the next step.
import Login from "./pages/Login";
import Register from "./pages/Register";

function ProtectedRoute({ children, allowedRoles }) {
  const { currentUser } = useApp();

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function App() {
  const { currentUser } = useApp();

  return (
    <Routes>
      <Route
        path="/login"
        element={
          currentUser ? <Navigate to="/" replace /> : <Login />
        }
      />

      <Route
        path="/register"
        element={
          currentUser ? <Navigate to="/" replace /> : <Register />
        }
      />

      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route
          path="/"
          element={
            <ProtectedRoute allowedRoles={["Admin", "Agent", "Customer"]}>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/tickets"
          element={
            <ProtectedRoute allowedRoles={["Admin", "Agent", "Customer"]}>
              <Tickets />
            </ProtectedRoute>
          }
        />

        <Route
          path="/chat"
          element={
            <ProtectedRoute allowedRoles={["Admin", "Agent"]}>
              <LiveChat />
            </ProtectedRoute>
          }
        />

        <Route
          path="/knowledge"
          element={
            <ProtectedRoute allowedRoles={["Admin", "Agent", "Customer"]}>
              <KnowledgeBase />
            </ProtectedRoute>
          }
        />

        <Route
          path="/customers"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <Customers />
            </ProtectedRoute>
          }
        />

        <Route
          path="/agents"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <Agents />
            </ProtectedRoute>
          }
        />

        <Route
          path="/analytics"
          element={
            <ProtectedRoute allowedRoles={["Admin", "Agent"]}>
              <Analytics />
            </ProtectedRoute>
          }
        />

        <Route
          path="/feedback"
          element={
            <ProtectedRoute allowedRoles={["Admin", "Customer"]}>
              <Feedback />
            </ProtectedRoute>
          }
        />

        <Route
          path="/reports"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <Reports />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default App;
