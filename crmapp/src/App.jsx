import React, { useState } from 'react';
import Sidebar from "./components/Sidebar/Sidebar.jsx";
import Dashboard from "./components/Dashboard/Dashboard.jsx";
import Login from "./components/Login/Login.jsx"; // ✅ Fixed spelling and file name
import "./App.css";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogOut = () => { // ✅ Fixed function declaration
    setIsAuthenticated(false);
  };

  // ✅ Conditional render before return
  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app-container">
      <Sidebar onLogout={handleLogOut} />
      <div className="dashboard-container">
        <Dashboard />
      </div>
    </div>
  );
}

export default App;
