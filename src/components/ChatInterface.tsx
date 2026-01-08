import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import TypingIndicator from "./TypingIndicator";
import WelcomeScreen from "./WelcomeScreen";
import { useToast } from "@/hooks/use-toast";
import { sendChatMessage } from "@/services/chatService";
import { WifiOff } from "lucide-react";

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: string;
}

interface ChatInterfaceProps {
  onConversationStart?: () => void;
  onCustomerHelped?: () => void;
}

const ChatInterface = ({ onConversationStart, onCustomerHelped }: ChatInterfaceProps) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isOfflineMode, setIsOfflineMode] = useState(false);
  const [sessionId] = useState(() => `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);



  const handleSendMessage = async (content: string) => {
    if (messages.length === 0) {
      onConversationStart?.();
    }

    const userMessage: Message = {
      id: `msg_${Date.now()}`,
      content,
      isUser: true,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    try {
      const { response, isOffline } = await sendChatMessage(sessionId, content);

      // Update offline mode state
      if (isOffline && !isOfflineMode) {
        setIsOfflineMode(true);
        toast({
          title: "Offline Mode",
          description: "Using offline responses. Functionality is limited but you can still explore our services.",
        });
      }

      const aiMessage: Message = {
        id: `msg_${Date.now()}_ai`,
        content: response,
        isUser: false,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, aiMessage]);
      onCustomerHelped?.();
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsTyping(false);
    }
  };

  const hasMessages = messages.length > 0;

  return (
    <div className="flex flex-col h-full">
      {/* Offline Mode Indicator */}
      {isOfflineMode && (
        <div className="px-4 pt-4">
          <div className="glass-card px-3 py-2 flex items-center gap-2 text-sm text-muted-foreground max-w-3xl mx-auto">
            <WifiOff className="w-4 h-4" />
            <span>Offline Mode - Using demo responses</span>
          </div>
        </div>
      )}
      <div className="flex-1 overflow-y-auto custom-scrollbar px-4">
        <AnimatePresence mode="wait">
          {!hasMessages ? (
            <WelcomeScreen onSuggestionClick={handleSendMessage} />
          ) : (
            <motion.div
              key="messages"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-3xl mx-auto py-6 space-y-4"
            >
              {messages.map((message) => (
                <ChatMessage
                  key={message.id}
                  message={message.content}
                  isUser={message.isUser}
                  timestamp={message.timestamp}
                />
              ))}

              <AnimatePresence>
                {isTyping && <TypingIndicator />}
              </AnimatePresence>

              <div ref={messagesEndRef} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-4 pb-6">
        <ChatInput onSendMessage={handleSendMessage} disabled={isTyping} />
      </div>
    </div>
  );
};

export default ChatInterface;
