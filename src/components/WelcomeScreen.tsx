import { motion } from "framer-motion";
import { Calendar, BedDouble, UtensilsCrossed, PartyPopper } from "lucide-react";
import ayassLogo from "@/assets/ayass-logo.png";

interface SuggestionProps {
  icon: React.ReactNode;
  text: string;
  onClick: () => void;
  delay: number;
}

const Suggestion = ({ icon, text, onClick, delay }: SuggestionProps) => (
  <motion.button
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    className="glass-suggestion p-4 text-left group flex items-start gap-3"
  >
    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-ayass-gold/20 to-transparent flex items-center justify-center flex-shrink-0 group-hover:from-ayass-gold/30 transition-all duration-300">
      {icon}
    </div>
    <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors leading-relaxed">
      {text}
    </span>
  </motion.button>
);

interface WelcomeScreenProps {
  onSuggestionClick: (message: string) => void;
}

const WelcomeScreen = ({ onSuggestionClick }: WelcomeScreenProps) => {
  const suggestions = [
    {
      icon: <BedDouble className="w-4 h-4 text-ayass-gold" />,
      text: "Check room availability for my dates",
    },
    {
      icon: <Calendar className="w-4 h-4 text-ayass-gold" />,
      text: "Help me make a reservation",
    },
    {
      icon: <UtensilsCrossed className="w-4 h-4 text-ayass-gold" />,
      text: "What dining options do you offer?",
    },
    {
      icon: <PartyPopper className="w-4 h-4 text-ayass-gold" />,
      text: "Tell me about banquet & event spaces",
    },
  ];

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        className="text-center mb-10"
      >
        <h1 className="text-3xl sm:text-4xl font-display font-medium text-foreground mb-3 tracking-tight">
          Welcome back
        </h1>
        <p className="text-muted-foreground max-w-sm mx-auto text-sm leading-relaxed">
          Your AI concierge for bookings, inquiries, and luxury hospitality.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg">
        {suggestions.map((suggestion, index) => (
          <Suggestion
            key={index}
            icon={suggestion.icon}
            text={suggestion.text}
            onClick={() => onSuggestionClick(suggestion.text)}
            delay={0.4 + index * 0.1}
          />
        ))}
      </div>
    </div>
  );
};

export default WelcomeScreen;
