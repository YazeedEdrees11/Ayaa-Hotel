import { motion } from "framer-motion";
import { LayoutDashboard, MessageSquare, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import ayassLogo from "@/assets/ayass-logo.png";

interface HeaderProps {
  activeView: "chat" | "dashboard";
  onViewChange: (view: "chat" | "dashboard") => void;
}

const Header = ({ activeView, onViewChange }: HeaderProps) => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 px-4 py-3"
    >
      <div className="glass-header max-w-4xl mx-auto px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <motion.img
            src={ayassLogo}
            alt="Ayass Hotel"
            className="h-8 w-auto"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.15 }}
          />

          <nav className="hidden sm:flex items-center gap-1 p-1 rounded-xl bg-white/[0.03]">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onViewChange("chat")}
              className={`rounded-lg px-4 h-8 text-sm font-medium transition-all duration-300 ${
                activeView === "chat"
                  ? "bg-white/10 text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-white/[0.05]"
              }`}
            >
              <MessageSquare className="w-4 h-4 mr-2" />
              Chat
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onViewChange("dashboard")}
              className={`rounded-lg px-4 h-8 text-sm font-medium transition-all duration-300 ${
                activeView === "dashboard"
                  ? "bg-white/10 text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-white/[0.05]"
              }`}
            >
              <LayoutDashboard className="w-4 h-4 mr-2" />
              Dashboard
            </Button>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-medium text-emerald-400">Online</span>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
