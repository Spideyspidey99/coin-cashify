import { Layout } from "@/components/layout";
import { useTasks, useCompleteTask } from "@/hooks/use-tasks";
import { Button } from "@/components/ui/button";
import { Download, Gamepad2, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function TasksPage() {
  const { data: tasks, isLoading } = useTasks();
  const { mutate: completeTask, isPending } = useCompleteTask();

  return (
    <Layout>
      <div className="mb-6">
        <h2 className="text-3xl font-bold">Premium Tasks</h2>
        <p className="text-muted-foreground mt-1">Download apps and hit milestones for huge rewards.</p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="aspect-square bg-card rounded-3xl animate-pulse" />
          ))}
        </div>
      ) : tasks?.length === 0 ? (
        <div className="text-center py-16 bg-card rounded-3xl border border-dashed border-border">
          <Gamepad2 className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
          <h3 className="font-semibold text-lg">All caught up!</h3>
          <p className="text-muted-foreground text-sm mt-1">More premium tasks coming tomorrow.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {tasks?.map((task, index) => (
            <motion.div 
              key={task.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-card p-5 rounded-[2rem] shadow-sm border border-border/50 flex flex-col relative overflow-hidden"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 rounded-2xl overflow-hidden bg-primary/10 flex items-center justify-center">
                  {task.imageUrl ? (
                    <img src={task.imageUrl} alt={task.title} className="w-full h-full object-cover" />
                  ) : (
                    <Gamepad2 className="w-7 h-7 text-primary" />
                  )}
                </div>
                <div className="font-black text-accent-foreground bg-accent/20 px-3 py-1 rounded-full text-sm">
                  {task.rewardCoins} <span className="text-[10px] uppercase">Coins</span>
                </div>
              </div>
              
              <h3 className="font-bold text-lg leading-tight mb-1">{task.title}</h3>
              <p className="text-xs text-muted-foreground mb-4 flex-1 line-clamp-2">{task.description}</p>
              
              <Button 
                className="w-full rounded-xl gap-2 font-semibold hover-elevate active-elevate-2"
                onClick={() => completeTask(task.id)}
                disabled={isPending}
              >
                <Download className="w-4 h-4" />
                Install & Earn
              </Button>
            </motion.div>
          ))}
        </div>
      )}
    </Layout>
  );
}
