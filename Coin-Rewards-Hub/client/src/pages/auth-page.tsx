import { motion } from "framer-motion";
import { Gift, Sparkles, Coins } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AuthPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col max-w-md mx-auto relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-500/20 blur-3xl pointer-events-none" />

      <div className="flex-1 flex flex-col items-center justify-center p-8 z-10">
        
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="w-24 h-24 bg-gradient-to-tr from-primary to-blue-500 rounded-3xl flex items-center justify-center shadow-2xl shadow-primary/30 mb-8 transform rotate-12"
        >
          <Gift className="w-12 h-12 text-white transform -rotate-12" />
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center space-y-4"
        >
          <h1 className="text-4xl font-black tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Earn real rewards <br/>every day.
          </h1>
          <p className="text-lg text-muted-foreground max-w-xs mx-auto">
            Watch ads, play games, and invite friends to earn coins you can withdraw as cash.
          </p>
        </motion.div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="w-full mt-12 space-y-4"
        >
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-card p-4 rounded-2xl shadow-sm border border-border/50 flex flex-col items-center text-center gap-2">
              <div className="bg-accent/20 p-3 rounded-full">
                <Coins className="w-6 h-6 text-accent-foreground" />
              </div>
              <span className="font-semibold text-sm">Instant Cashouts</span>
            </div>
            <div className="bg-card p-4 rounded-2xl shadow-sm border border-border/50 flex flex-col items-center text-center gap-2">
              <div className="bg-primary/10 p-3 rounded-full">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <span className="font-semibold text-sm">Daily New Tasks</span>
            </div>
          </div>

          <Button 
            size="lg" 
            className="w-full h-14 text-lg font-bold rounded-2xl shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            onClick={() => window.location.href = "/api/login"}
          >
            Continue with Replit
          </Button>
          <p className="text-xs text-center text-muted-foreground px-4">
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </motion.div>

      </div>
    </div>
  );
}
