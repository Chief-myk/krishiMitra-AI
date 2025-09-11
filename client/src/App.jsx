import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footbar from "./components/Footbar";
import UserContext from "./context/UserContext";
import AuthContext from "./context/AuthContext";
import GeoContext from "./context/GeoContext";

// ✅ Lazy load pages for better performance
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Weather = lazy(() => import("./pages/Weather"));
const Market = lazy(() => import("./pages/Market"));
const Model = lazy(() => import("./pages/Model"));
const Login = lazy(() => import("./pages/Login"));
const Profile = lazy(() => import("./pages/Profile"));
const Help = lazy(() => import("./pages/Help"));
const Community = lazy(() => import("./pages/Community"));
const Notes = lazy(() => import("./pages/Notes"));

// ✅ Optional: 404 Page
const NotFound = () => (
  <div className="flex flex-col items-center justify-center min-h-screen text-center">
    <h1 className="text-4xl font-bold mb-4">404</h1>
    <p className="text-lg text-gray-600">Oops! Page not found.</p>
  </div>
);

const App = () => {
  return (
    <BrowserRouter>
      <AuthContext>
        <UserContext>
          <GeoContext>
            <Navbar />
            {/* ✅ Suspense loader to avoid blank screen during lazy load */}
            <Suspense
              fallback={
                <div className="flex justify-center items-center min-h-screen">
                  <p className="text-lg font-medium">Loading...</p>
                </div>
              }
            >
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/weather" element={<Weather />} />
                <Route path="/market" element={<Market />} />
                <Route path="/model" element={<Model />} />
                <Route path="/auth" element={<Login />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/help" element={<Help />} />
                <Route path="/community" element={<Community />} />
                <Route path="/notes" element={<Notes />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
            <Footbar />
          </GeoContext>
        </UserContext>
      </AuthContext>
    </BrowserRouter>
  );
};

export default App;
