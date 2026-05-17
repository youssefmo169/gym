import { useState } from "react";
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { auth, db } from "../lib/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { Dumbbell, LogIn } from "lucide-react";
import { motion } from "motion/react";

export default function Login() {
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      
      // Check if user exists in Firestore, if not create as MEMBER
      const userDoc = await getDoc(doc(db, "users", user.uid));
      if (!userDoc.exists()) {
        await setDoc(doc(db, "users", user.uid), {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
          photoURL: user.photoURL,
          role: "MEMBER",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
      }
    } catch (error) {
      console.error("Login Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen w-full flex items-center justify-center frosted-bg relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-gold/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent-red/5 rounded-full blur-[120px]" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full px-8 py-12 luxury-card z-10 text-center glass-panel"
      >
        <div className="inline-flex items-center justify-center p-4 bg-gold/10 rounded-2xl mb-8">
          <Dumbbell className="w-10 h-10 text-gold" />
        </div>
        
        <h1 className="text-4xl font-bold mb-2 serif tracking-tight">AURA <span className="gold-text">FITNESS</span></h1>
        <p className="text-white/60 mb-10 text-sm tracking-widest uppercase">Enterprise ERP System</p>
        
        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full flex items-center justify-center gap-3 gold-button py-4 rounded-xl text-lg shadow-[0_0_20px_rgba(212,175,55,0.2)]"
        >
          {loading ? (
            <div className="h-5 w-5 border-2 border-luxury-black/30 border-t-luxury-black animate-spin rounded-full" />
          ) : (
            <>
              <LogIn className="w-5 h-5" />
              Continue with Google
            </>
          )}
        </button>
        
        <p className="mt-8 text-white/40 text-xs">
          By continuing, you agree to Aura Fitness Terms of Service.
        </p>
      </motion.div>
    </div>
  );
}
