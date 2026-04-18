import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import heroImage from "@assets/generated_images/anime_couple_watching_fireworks.png";

export default function Login() {
  const [, setLocation] = useLocation();
  const [date, setDate] = useState("");
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (date === "26-06-2009" || date === "26/06/2009") {
      setError(false);
      setSuccess(true);
      setTimeout(() => {
        setLocation("/home");
      }, 3000);
    } else {
      setError(true);
      setSuccess(false);
      // Shake animation effect for error
      setTimeout(() => setError(false), 500);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/60 z-10 backdrop-blur-sm" />
        <img
          src={heroImage}
          alt="Background"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-20 w-full max-w-md px-6">
        <AnimatePresence mode="wait">
          {!success ? (
            <motion.div
              key="login-form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ 
                opacity: 1, 
                y: 0,
                x: error ? [-10, 10, -10, 10, 0] : 0 
              }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: error ? 0.4 : 0.6 }}
              className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 shadow-2xl text-center"
            >
              <h1 className="font-script text-4xl text-primary mb-2">Welcome</h1>
              <h2 className="font-sans text-xl text-white mb-8">
                Are you the right person I'm thinking of?
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <p className="text-white/80 mb-2 text-sm">Enter your Date of Birth (DD-MM-YYYY)</p>
                  <Input
                    type="text"
                    placeholder="e.g. 26-06-2009"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="bg-white/20 border-white/30 text-white placeholder:text-white/50 text-center text-lg h-12"
                  />
                  {error && (
                    <p className="text-red-400 text-sm mt-2 font-medium">
                      Sorry, that's not correct.
                    </p>
                  )}
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full h-12 text-lg bg-primary hover:bg-primary/90 text-white rounded-full transition-all hover:scale-[1.02]"
                >
                  Enter
                </Button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="success-message"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 10, delay: 0.2 }}
                className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-primary"
              >
                <span className="text-4xl">❤️</span>
              </motion.div>
              <h1 className="font-script text-5xl md:text-6xl text-primary mb-4 drop-shadow-lg">
                Congratulations!
              </h1>
              <h2 className="font-sans text-2xl md:text-3xl text-white font-light tracking-wide leading-relaxed">
                You are the person this website was waiting for.
              </h2>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}