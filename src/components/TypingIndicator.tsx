import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const TypingIndicator = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="flex gap-3"
    >
      <div className="flex-shrink-0 w-8 h-8 rounded-xl glass-card flex items-center justify-center">
        <Sparkles className="w-4 h-4 text-ayass-gold" />
      </div>
      
      <div className="chat-bubble-ai flex items-center gap-1.5 px-4 py-4">
        <span className="w-2 h-2 rounded-full bg-ayass-gold typing-dot" />
        <span className="w-2 h-2 rounded-full bg-ayass-gold typing-dot" />
        <span className="w-2 h-2 rounded-full bg-ayass-gold typing-dot" />
      </div>
    </motion.div>
  );
};

export default TypingIndicator;
