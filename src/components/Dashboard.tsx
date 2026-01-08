import { motion } from "framer-motion";
import DashboardStats from "./DashboardStats";
import { Clock, TrendingUp, Users, Bot } from "lucide-react";

interface DashboardProps {
  stats: {
    conversationsStarted: number;
    customersHelped: number;
    humanEscalations: number;
    avgResponseTime: string;
  };
}

const Dashboard = ({ stats }: DashboardProps) => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-6 overflow-y-auto h-full custom-scrollbar">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl sm:text-3xl font-display font-medium text-foreground mb-2 tracking-tight">
          Concierge Dashboard
        </h1>
        <p className="text-muted-foreground text-sm">
          Monitor AI concierge performance and guest interactions
        </p>
      </motion.div>

      <DashboardStats stats={stats} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-5"
        >
          <h3 className="text-sm font-display font-medium text-foreground mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-ayass-gold" />
            Popular Inquiries
          </h3>
          <div className="space-y-3">
            {[
              { label: "Room Availability", percentage: 35 },
              { label: "Reservations", percentage: 28 },
              { label: "Dining Options", percentage: 20 },
              { label: "Banquet Services", percentage: 12 },
              { label: "General Inquiries", percentage: 5 },
            ].map((item, index) => (
              <div key={index} className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">{item.label}</span>
                  <span className="text-foreground font-medium">{item.percentage}%</span>
                </div>
                <div className="h-1 bg-white/[0.05] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.percentage}%` }}
                    transition={{ duration: 1, delay: 0.5 + index * 0.1, ease: [0.4, 0, 0.2, 1] }}
                    className="h-full bg-gradient-to-r from-ayass-gold to-ayass-gold-light rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-5"
        >
          <h3 className="text-sm font-display font-medium text-foreground mb-4 flex items-center gap-2">
            <Clock className="w-4 h-4 text-ayass-gold" />
            Recent Activity
          </h3>
          <div className="space-y-3">
            {[
              { icon: <Bot className="w-3.5 h-3.5" />, text: "AI resolved booking inquiry", time: "2 min ago" },
              { icon: <Users className="w-3.5 h-3.5" />, text: "New conversation started", time: "5 min ago" },
              { icon: <Bot className="w-3.5 h-3.5" />, text: "Room availability checked", time: "8 min ago" },
              { icon: <Users className="w-3.5 h-3.5" />, text: "Guest inquiry about dining", time: "12 min ago" },
              { icon: <Bot className="w-3.5 h-3.5" />, text: "Banquet information provided", time: "15 min ago" },
            ].map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="flex items-center gap-3 text-xs"
              >
                <div className="w-7 h-7 rounded-lg bg-ayass-gold/10 flex items-center justify-center text-ayass-gold">
                  {activity.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-foreground truncate">{activity.text}</p>
                  <p className="text-muted-foreground/60">{activity.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
