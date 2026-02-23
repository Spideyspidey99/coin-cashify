import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { PlaySquare, Gamepad2, Wallet, User as UserIcon, Coins, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useProfile } from "@/hooks/use-profile";
import { useAuth } from "@/hooks/use-auth";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [location] = useLocation();
  const { data: profile, isLoading: isProfileLoading } = useProfile();
  const { isAuthenticated, isLoading: isAuthLoading } = useAuth();

  const navItems = [
    { icon: PlaySquare, label: "Ads", path: "/" },
    { icon: Gamepad2, label: "Tasks", path: "/tasks" },
    { icon: Wallet, label: "Wallet", path: "/wallet" },
    { icon: UserIcon, label: "Profile", path: "/profile" },
  ];

  if (isAuthLoading || (isAuthenticated && isProfileLoading)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  // Allow children to handle unauthenticated state (usually redirecting or showing AuthPage)

  return (
    <div className="min-h-screen bg-secondary/30 text-foreground flex flex-col max-w-md mx-auto relative shadow-2xl overflow-hidden">
      {/* Header */}
      <header className="sticky top-0 z-40 glass px-6 py-4 flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-blue-500 bg-clip-text text-transparent">
            RewardBox
          </h1>
        </div>
        <div className="flex items-center gap-2 bg-accent/20 px-3 py-1.5 rounded-full border border-accent/30 shadow-inner">
          <Coins className="w-5 h-5 text-accent-foreground" />
          <span className="font-bold text-accent-foreground">{profile?.coins || 0}</span>
        </div>
      </header>

      {/* Main Content Area - Requires padding bottom for nav */}
      <main className="flex-1 overflow-y-auto pb-24 px-4 pt-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={location}
            initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full max-w-md mx-auto z-50 pb-safe">
        <div className="glass mx-4 mb-4 rounded-2xl p-2 flex justify-around items-center shadow-lg shadow-primary/5">
          {navItems.map((item) => {
            const isActive = location === item.path;
            const Icon = item.icon;
            
            return (
              <Link key={item.path} href={item.path} className="relative flex-1 py-3 flex flex-col items-center gap-1 group">
                <div className={`relative z-10 transition-colors duration-300 ${isActive ? "text-primary" : "text-muted-foreground group-hover:text-primary/70"}`}>
                  <Icon className="w-6 h-6" strokeWidth={isActive ? 2.5 : 2} />
                </div>
                {isActive && (
                  <motion.div 
                    layoutId="bottom-nav-indicator"
                    className="absolute inset-0 bg-primary/10 rounded-xl z-0"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className={`text-[10px] font-medium z-10 ${isActive ? "text-primary" : "text-muted-foreground"}`}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
