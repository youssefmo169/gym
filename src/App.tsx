import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import { auth, db } from "./lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import Dashboard from "./pages/Dashboard";
import Members from "./pages/Members";
import Attendance from "./pages/Attendance";
import Payments from "./pages/Payments";
import Inventory from "./pages/Inventory";
import Workouts from "./pages/Workouts";
import Nutrition from "./pages/Nutrition";
import Settings from "./pages/Settings";
import Login from "./pages/Login";
import Layout from "./components/layout/Layout";
import { Loader2 } from "lucide-react";
import { ThemeProvider } from "./context/ThemeContext";

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    return onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        const userDoc = await getDoc(doc(db, "users", u.uid));
        if (userDoc.exists()) {
          setRole(userDoc.data().role);
        }
      } else {
        setRole(null);
      }
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-luxury-black">
        <Loader2 className="w-12 h-12 text-gold animate-spin" />
      </div>
    );
  }

  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
          
          <Route
            path="/"
            element={
              user ? (
                <Layout user={user} role={role}>
                  <Dashboard user={user} role={role} />
                </Layout>
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          <Route
            path="/members"
            element={
              user ? (
                <Layout user={user} role={role}>
                  <Members />
                </Layout>
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          <Route
             path="/attendance"
             element={
               user ? (
                 <Layout user={user} role={role}>
                   <Attendance />
                 </Layout>
               ) : (
                 <Navigate to="/login" />
               )
             }
           />

          <Route
             path="/payments"
             element={
               user ? (
                 <Layout user={user} role={role}>
                   <Payments />
                 </Layout>
               ) : (
                 <Navigate to="/login" />
               )
             }
           />

          <Route
             path="/inventory"
             element={
               user ? (
                 <Layout user={user} role={role}>
                   <Inventory />
                 </Layout>
               ) : (
                 <Navigate to="/login" />
               )
             }
           />

          <Route
             path="/workouts"
             element={
               user ? (
                 <Layout user={user} role={role}>
                   <Workouts />
                 </Layout>
               ) : (
                 <Navigate to="/login" />
               )
             }
           />

          <Route
             path="/nutrition"
             element={
               user ? (
                 <Layout user={user} role={role}>
                   <Nutrition />
                 </Layout>
               ) : (
                 <Navigate to="/login" />
               )
             }
           />

          <Route
             path="/settings"
             element={
               user ? (
                 <Layout user={user} role={role}>
                   <Settings />
                 </Layout>
               ) : (
                 <Navigate to="/login" />
               )
             }
           />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
