import { useState } from "react";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import ChatInterface from "@/components/ChatInterface";
import Dashboard from "@/components/Dashboard";
import luxuryBg from "@/assets/luxury-hotel-bg.jpg";

const Index = () => {
  const [activeView, setActiveView] = useState<"chat" | "dashboard">("chat");
  const [stats, setStats] = useState({
    conversationsStarted: 156,
    customersHelped: 142,
    humanEscalations: 8,
    avgResponseTime: "1.2s",
  });

  const handleConversationStart = () => {
    setStats((prev) => ({
      ...prev,
      conversationsStarted: prev.conversationsStarted + 1,
    }));
  };

  const handleCustomerHelped = () => {
    setStats((prev) => ({
      ...prev,
      customersHelped: prev.customersHelped + 1,
    }));
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] relative overflow-hidden">
      {/* Luxury background image - very subtle */}
      <div
        className="fixed inset-0 z-0 opacity-[0.04]"
        style={{
          backgroundImage: `url(${luxuryBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Ambient glow orbs */}
      <div className="ambient-orb orb-purple w-[600px] h-[600px] -top-60 -left-60 animate-float" />
      <div className="ambient-orb orb-blue w-[500px] h-[500px] top-20 -right-40 animate-float-delayed" />
      <div className="ambient-orb orb-gold w-[400px] h-[400px] bottom-40 left-1/3 animate-float-slow" />
      <div className="ambient-orb orb-purple w-[450px] h-[450px] -bottom-40 right-10 animate-float opacity-30" />

      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header activeView={activeView} onViewChange={setActiveView} />

        <main className="flex-1 pt-20">
          <motion.div
            key={activeView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            className="h-[calc(100vh-5rem)]"
          >
            {activeView === "chat" ? (
              <ChatInterface
                onConversationStart={handleConversationStart}
                onCustomerHelped={handleCustomerHelped}
              />
            ) : (
              <Dashboard stats={stats} />
            )}
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default Index;
