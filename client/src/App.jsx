import React, { useState } from "react";
import { AppHeader } from "./components/AppHeader.jsx";
import { AuthPage } from "./pages/AuthPage.jsx";
import { DoctorsPage } from "./pages/DoctorsPage.jsx";
import { AppointmentsPage } from "./pages/AppointmentsPage.jsx";
import { RecordsPage } from "./pages/RecordsPage.jsx";
import { AdminPage } from "./pages/AdminPage.jsx";

const tabs = {
  auth: AuthPage,
  doctors: DoctorsPage,
  appointments: AppointmentsPage,
  records: RecordsPage,
  admin: AdminPage
};

const initialSession = {
  token: "",
  user: null
};

const App = () => {
  const [activeTab, setActiveTab] = useState("auth");
  const [session, setSession] = useState(initialSession);

  const handleAuthSuccess = (data) => {
    setSession({ token: data.token, user: data.user });
  };

  const ActivePage = tabs[activeTab];

  return (
    <div className="app">
      <AppHeader activeTab={activeTab} onTabChange={setActiveTab} />
      <main>
        <section className="banner">
          <div>
            <h2>Welcome{session.user ? `, ${session.user.name}` : ""}!</h2>
            <p className="muted">
              Use the tabs to explore the features. Your JWT token stays in memory while this tab is
              open, keeping the demo simple.
            </p>
          </div>
          {session.user && (
            <div className="chip-group">
              <span className="chip">Role: {session.user.role}</span>
              <span className="chip">Email: {session.user.email}</span>
            </div>
          )}
        </section>
        <ActivePage token={session.token} onAuthSuccess={handleAuthSuccess} />
      </main>
    </div>
  );
};

export default App;
