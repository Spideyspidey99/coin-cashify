import { useState } from "react";
import { Layout } from "@/components/layout";
import { useAds, useCompleteTask } from "@/hooks/use-tasks";
import { Button } from "@/components/ui/button";
import { Play, Loader2, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function HomeAdsPage() {
  const { data: ads, isLoading } = useAds();
  const { mutate: completeAd, isPending: isCompleting } = useCompleteTask();
  const [playingAdId, setPlayingAdId] = useState<number | null>(null);

  const handleWatchAd = (id: number) => {
    setPlayingAdId(id);
    // Simulate watching a 3-second ad
    setTimeout(() => {
      completeAd(id, {
        onSettled: () => {
          setPlayingAdId(null);
        }
      });
    }, 3000);
  };

  return (
    <Layout>
      <div className="mb-6">
        <h2 className="text-3xl font-bold">Watch & Earn</h2>
        <p className="text-muted-foreground mt-1">Discover new apps and get rewarded.</p>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 bg-card rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : ads?.length === 0 ? (
        <div className="text-center py-12 bg-card rounded-3xl border border-dashed border-border">
          <Play className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
          <h3 className="font-semibold text-lg">No ads available</h3>
          <p className="text-muted-foreground text-sm mt-1">Check back later for more opportunities!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {ads?.map((ad) => (
            <motion.div 
              key={ad.id}
              whileHover={{ scale: 0.98 }}
              whileTap={{ scale: 0.95 }}
              className="bg-card p-4 rounded-3xl shadow-sm border border-border/60 flex items-center gap-4 relative overflow-hidden group"
            >
              {/* Decorative background shape */}
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors" />
              
              <div className="w-16 h-16 rounded-2xl overflow-hidden bg-secondary flex-shrink-0 relative">
                {ad.imageUrl ? (
                  <img src={ad.imageUrl} alt={ad.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-primary/10 text-primary">
                    <Play className="w-8 h-8 ml-1" />
                  </div>
                )}
              </div>
              
              <div className="flex-1">
                <h3 className="font-bold text-foreground line-clamp-1">{ad.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-1">{ad.description}</p>
                <div className="mt-2 font-bold text-accent-foreground text-sm bg-accent/20 inline-block px-2 py-0.5 rounded-md">
                  +{ad.rewardCoins} Coins
                </div>
              </div>

              <Button 
                size="icon" 
                className="rounded-full shadow-md shrink-0 hover-elevate active-elevate-2"
                onClick={() => handleWatchAd(ad.id)}
                disabled={isCompleting || playingAdId !== null}
              >
                <Play className="w-5 h-5 ml-1" />
              </Button>
            </motion.div>
          ))}
        </div>
      )}

      {/* Fake Video Player Overlay */}
      <AnimatePresence>
        {playingAdId && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 flex flex-col items-center justify-center p-6"
          >
            <Loader2 className="w-12 h-12 text-primary animate-spin mb-6" />
            <h3 className="text-white text-xl font-bold mb-2">Watching Sponsored Content...</h3>
            <p className="text-white/60 text-center text-sm">Please wait while the video completes.<br/>Do not close this screen.</p>
            
            <div className="w-full max-w-xs h-2 bg-white/20 rounded-full mt-8 overflow-hidden">
              <motion.div 
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 3, ease: "linear" }}
                className="h-full bg-primary"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
