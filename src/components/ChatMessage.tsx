import { motion } from "framer-motion";
import { User, Sparkles } from "lucide-react";

interface ChatMessageProps {
  message: string;
  isUser: boolean;
  timestamp?: string;
}

const ChatMessage = ({ message, isUser, timestamp }: ChatMessageProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}
    >
      <div
        className={`flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center ${
          isUser
            ? "bg-gradient-to-br from-ayass-gold to-ayass-gold-light"
            : "glass-card"
        }`}
      >
        {isUser ? (
          <User className="w-4 h-4 text-white" />
        ) : (
          <Sparkles className="w-4 h-4 text-ayass-gold" />
        )}
      </div>
      
      <div className={`max-w-[80%] ${isUser ? "items-end" : "items-start"}`}>
        <div className={isUser ? "chat-bubble-user" : "chat-bubble-ai"}>
          <p className="text-sm leading-relaxed text-foreground/95">{message}</p>
        </div>
        {timestamp && (
          <p className={`text-[11px] text-muted-foreground/50 mt-1.5 ${isUser ? "text-right" : "text-left"}`}>
            {timestamp}
          </p>
        )}
      </div>
    </motion.div>
  );
};

export default ChatMessage;
