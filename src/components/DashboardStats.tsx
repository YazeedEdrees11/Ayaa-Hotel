import { motion } from "framer-motion";
import { MessageSquare, Users, HeadphonesIcon, Zap } from "lucide-react";

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  change?: string;
  positive?: boolean;
  delay?: number;
}

const StatCard = ({ icon, label, value, change, positive = true, delay = 0 }: StatCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    className="stat-card"
  >
    <div className="flex items-start justify-between mb-4">
      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-ayass-gold/15 to-ayass-gold/5 flex items-center justify-center">
        {icon}
      </div>
      {change && (
        <span className={`text-xs font-medium flex items-center gap-1 px-2 py-0.5 rounded-full ${
          positive 
            ? "text-emerald-400 bg-emerald-400/10" 
            : "text-rose-400 bg-rose-400/10"
        }`}>
          {change}
        </span>
      )}
    </div>
    <p className="text-2xl sm:text-3xl font-display font-medium text-foreground tracking-tight">{value}</p>
    <p className="text-sm text-muted-foreground mt-1">{label}</p>
  </motion.div>
);

interface DashboardStatsProps {
  stats: {
    conversationsStarted: number;
    customersHelped: number;
    humanEscalations: number;
    avgResponseTime: string;
  };
}

const DashboardStats = ({ stats }: DashboardStatsProps) => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        icon={<MessageSquare className="w-5 h-5 text-ayass-gold" />}
        label="Conversations Started"
        value={stats.conversationsStarted}
        change="+12%"
        delay={0}
      />
      <StatCard
        icon={<Users className="w-5 h-5 text-ayass-gold" />}
        label="Customers Helped"
        value={stats.customersHelped}
        change="+8%"
        delay={0.1}
      />
      <StatCard
        icon={<HeadphonesIcon className="w-5 h-5 text-ayass-gold" />}
        label="Human Escalations"
        value={stats.humanEscalations}
        change="5%"
        positive={false}
        delay={0.2}
      />
      <StatCard
        icon={<Zap className="w-5 h-5 text-ayass-gold" />}
        label="Avg Response Time"
        value={stats.avgResponseTime}
        change="-15%"
        delay={0.3}
      />
    </div>
  );
};

export default DashboardStats;
