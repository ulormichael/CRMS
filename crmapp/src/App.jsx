import { useState, useEffect } from 'react';
import Background from "./components/Background/Background.jsx";
import Navbar from "./pages/Navbar/Navbar.jsx";
import Banner from "./pages/Banner/Banner.jsx";

const App = () => {
  let BannerData = [
    { text1: "Contact Management", text2: "Lead Management" },
    { text1: "Sales Tracking", text2: "Task Management" },
    { text1: "Customer", text2: "Analytics Reports" },
  ];

  const [bannerCount, setBannerCount] = useState(1);
  const [playStatus, setPlayStatus] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setBannerCount((count) => (count === 2 ? 0 : count + 1));
    }, 3000);

    // Clean up the interval on component unmount
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <Background playStatus={playStatus} bannerCount={bannerCount} />
      <Navbar />
      <Banner
        setPlayStatus={setPlayStatus}
        bannerData={BannerData[bannerCount]}
        bannerCount={bannerCount}
        setBannerCount={setBannerCount}
        playStatus={playStatus}
      />
    </div>
  );
};

export default App;

    















// import React from 'react';
// import { Routes, Route } from 'react-router-dom';
// import Home from "./pages/Home/Home.jsx";
// import Sidebar from "./components/Sidebar/Sidebar.jsx";
// import Dashboard from "./components/Dashboard/Dashboard.jsx";
// import "./App.css";

// // A wrapper to include Sidebar with Dashboard page
// function DashboardPage() {
//   return (
//     <div className="app-container">
//       <Sidebar />
//       <div className="dashboard-container">
//         <Dashboard />
//       </div>
//     </div>
//   );
// }

// function App() {
//   return (
//     <Routes>
//       <Route path="/" element={<Home />} />
//       <Route path="/dashboard" element={<Dashboard />} />
//     </Routes>
//   );
// }

// export default App;









// // import React, { useState } from 'react';
// // import Home from "./pages/Home/Home.jsx";
// // import Sidebar from "./components/Sidebar/Sidebar.jsx";
// // import Dashboard from "./components/Dashboard/Dashboard.jsx";
// // import Login from "./components/Login/Login.jsx"; // ✅ Fixed spelling and file name
// // import "./App.css";

// // function App() {
// //   const [isAuthenticated, setIsAuthenticated] = useState(false);

// //   const handleLogin = () => {
// //     setIsAuthenticated(true);
// //   };

// //   const handleLogOut = () => { // ✅ Fixed function declaration
// //     setIsAuthenticated(false);
// //   };

// //   // ✅ Conditional render before return
// //   if (!isAuthenticated) {
// //     return <Login onLogin={handleLogin} />;
// //   }

// //   return (
// //     <div className="app-container">
// //       <Sidebar onLogout={handleLogOut} />
// //       <div className="dashboard-container">
// //         <Dashboard />
// //       </div>
// //     </div>
// //   );
// // }

// // export default App;
