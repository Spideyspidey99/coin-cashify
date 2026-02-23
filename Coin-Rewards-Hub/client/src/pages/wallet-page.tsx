import { useState } from "react";
import { Layout } from "@/components/layout";
import { useProfile } from "@/hooks/use-profile";
import { useWithdrawals, useCreateWithdrawal } from "@/hooks/use-wallet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Wallet, History, CornerRightUp, Coins, Clock, CheckCircle2, XCircle } from "lucide-react";
import { format } from "date-fns";

export default function WalletPage() {
  const { data: profile } = useProfile();
  const { data: withdrawals, isLoading: isHistoryLoading } = useWithdrawals();
  const { mutate: withdraw, isPending } = useCreateWithdrawal();
  const [amount, setAmount] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = parseInt(amount, 10);
    if (!isNaN(numAmount) && numAmount >= 100) {
      withdraw(numAmount, {
        onSuccess: () => {
          setIsOpen(false);
          setAmount("");
        }
      });
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case 'rejected': return <XCircle className="w-5 h-5 text-destructive" />;
      default: return <Clock className="w-5 h-5 text-yellow-500" />;
    }
  };

  return (
    <Layout>
      <div className="mb-6">
        <h2 className="text-3xl font-bold">Your Wallet</h2>
        <p className="text-muted-foreground mt-1">Manage your earnings and cashouts.</p>
      </div>

      {/* Balance Card */}
      <div className="bg-gradient-to-br from-primary to-blue-600 rounded-[2rem] p-6 text-white shadow-xl shadow-primary/20 mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-black/10 rounded-full blur-xl -ml-8 -mb-8 pointer-events-none" />
        
        <p className="text-white/80 font-medium mb-1 relative z-10">Total Balance</p>
        <div className="flex items-end gap-2 mb-6 relative z-10">
          <span className="text-5xl font-black tracking-tight">{profile?.coins || 0}</span>
          <span className="text-white/80 font-medium mb-1.5">Coins</span>
        </div>

        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="w-full bg-white text-primary hover:bg-white/90 rounded-xl h-12 font-bold text-lg shadow-lg relative z-10 hover-elevate active-elevate-2">
              <Wallet className="w-5 h-5 mr-2" />
              Withdraw Cash
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md rounded-[2rem]">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold">Request Withdrawal</DialogTitle>
              <DialogDescription>
                Exchange your coins for real money. Minimum withdrawal is 100 coins (₹1).
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleWithdraw} className="space-y-6 pt-4">
              <div className="space-y-2">
                <Label htmlFor="amount" className="text-sm font-semibold">Amount (Coins)</Label>
                <div className="relative">
                  <Coins className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input 
                    id="amount" 
                    type="number" 
                    min="100" 
                    max={profile?.coins || 0}
                    required
                    placeholder="e.g. 500"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="pl-10 h-14 rounded-xl text-lg font-medium"
                  />
                </div>
                <p className="text-xs text-muted-foreground flex justify-between">
                  <span>Available: {profile?.coins || 0}</span>
                  <span>Est. Value: ₹{(parseInt(amount || '0') / 100).toFixed(2)}</span>
                </p>
              </div>
              <DialogFooter>
                <Button 
                  type="submit" 
                  className="w-full h-12 rounded-xl font-bold text-lg"
                  disabled={isPending || parseInt(amount || '0') < 100 || parseInt(amount || '0') > (profile?.coins || 0)}
                >
                  {isPending ? "Processing..." : "Confirm Withdrawal"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* History */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <History className="w-5 h-5 text-muted-foreground" />
            Recent Activity
          </h3>
        </div>

        {isHistoryLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 bg-card rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : withdrawals?.length === 0 ? (
          <div className="text-center py-8 bg-card rounded-2xl border border-dashed border-border">
            <p className="text-muted-foreground text-sm">No withdrawals yet.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {withdrawals?.map((w) => (
              <div key={w.id} className="bg-card p-4 rounded-2xl shadow-sm border border-border/50 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-xl ${w.status === 'pending' ? 'bg-yellow-500/10' : w.status === 'approved' ? 'bg-green-500/10' : 'bg-destructive/10'}`}>
                    {getStatusIcon(w.status)}
                  </div>
                  <div>
                    <p className="font-semibold capitalize text-sm">{w.status} Withdrawal</p>
                    <p className="text-xs text-muted-foreground">{format(new Date(w.createdAt), "MMM d, yyyy • h:mm a")}</p>
                  </div>
                </div>
                <div className="font-bold text-foreground">
                  -{w.amount}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
