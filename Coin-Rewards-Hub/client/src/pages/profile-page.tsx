import { Layout } from "@/components/layout";
import { useProfile } from "@/hooks/use-profile";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Copy, Users, LogOut, ShieldCheck, HelpCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ProfilePage() {
  const { data: profile } = useProfile();
  const { user } = useAuth();
  const { toast } = useToast();

  const handleCopy = () => {
    if (profile?.referralCode) {
      navigator.clipboard.writeText(profile.referralCode);
      toast({
        title: "Copied!",
        description: "Referral code copied to clipboard.",
      });
    }
  };

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  return (
    <Layout>
      <div className="mb-6">
        <h2 className="text-3xl font-bold">Profile</h2>
      </div>

      {/* User Info Card */}
      <div className="bg-card p-6 rounded-[2rem] shadow-sm border border-border/50 flex items-center gap-5 mb-6">
        <Avatar className="w-20 h-20 border-4 border-background shadow-md">
          <AvatarImage src={profile?.profileImageUrl || undefined} />
          <AvatarFallback className="text-2xl bg-primary/10 text-primary font-bold">
            {profile?.firstName?.charAt(0) || user?.email?.charAt(0) || "U"}
          </AvatarFallback>
        </Avatar>
        <div>
          <h3 className="font-bold text-xl">{profile?.firstName ? `${profile.firstName} ${profile.lastName || ''}` : 'User'}</h3>
          <p className="text-muted-foreground text-sm truncate max-w-[200px]">{user?.email}</p>
          <div className="mt-2 bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded-md inline-block">
            Member
          </div>
        </div>
      </div>

      {/* Referral Section */}
      <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-[2rem] p-6 text-white shadow-lg mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10" />
        
        <div className="flex items-center gap-3 mb-2 relative z-10">
          <Users className="w-6 h-6 text-white/90" />
          <h3 className="font-bold text-lg">Invite & Earn</h3>
        </div>
        <p className="text-white/80 text-sm mb-6 relative z-10 leading-relaxed">
          Share your code with friends. When they sign up, you earn <span className="font-bold text-accent">1,000 Coins (₹10)</span>!
        </p>

        <div className="bg-black/20 rounded-xl p-1 flex items-center relative z-10 border border-white/10 backdrop-blur-sm">
          <div className="flex-1 font-mono font-bold text-lg tracking-widest text-center">
            {profile?.referralCode || "------"}
          </div>
          <Button 
            variant="secondary" 
            size="icon" 
            className="rounded-lg shrink-0 text-foreground bg-white hover:bg-white/90"
            onClick={handleCopy}
          >
            <Copy className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center relative z-10 text-sm">
          <span className="text-white/80 font-medium">Total Referrals</span>
          <span className="font-bold bg-white/20 px-3 py-1 rounded-full">{profile?.totalReferrals || 0}</span>
        </div>
      </div>

      {/* Settings Menu */}
      <div className="space-y-3 mb-8">
        <h4 className="font-bold text-sm text-muted-foreground uppercase tracking-wider ml-2 mb-2">Settings & Legal</h4>
        
        <button className="w-full bg-card p-4 rounded-2xl shadow-sm border border-border/50 flex items-center justify-between hover-elevate active-elevate-2">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-secondary rounded-lg"><ShieldCheck className="w-5 h-5 text-muted-foreground" /></div>
            <span className="font-semibold">Privacy Policy</span>
          </div>
        </button>
        
        <button className="w-full bg-card p-4 rounded-2xl shadow-sm border border-border/50 flex items-center justify-between hover-elevate active-elevate-2">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-secondary rounded-lg"><HelpCircle className="w-5 h-5 text-muted-foreground" /></div>
            <span className="font-semibold">Help & Support</span>
          </div>
        </button>

        <button 
          onClick={handleLogout}
          className="w-full bg-card p-4 rounded-2xl shadow-sm border border-border/50 flex items-center justify-between group hover:border-destructive/30 hover-elevate active-elevate-2"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-destructive/10 rounded-lg group-hover:bg-destructive/20 transition-colors">
              <LogOut className="w-5 h-5 text-destructive" />
            </div>
            <span className="font-semibold text-destructive">Log Out</span>
          </div>
        </button>
      </div>
      
      <p className="text-center text-xs text-muted-foreground opacity-50 pb-8">RewardBox App v1.0.0</p>
    </Layout>
  );
}
