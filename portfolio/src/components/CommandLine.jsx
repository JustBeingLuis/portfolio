import { useState, useEffect } from "react";
import { PROFILE_INFO } from "@/config/profileData";

export const CommandLine = ({ command }) => {
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (!command) {
      setDisplayedText("");
      setIsTyping(false);
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setDisplayedText(command);
      setIsTyping(false);
      return;
    }

    setIsTyping(true);
    setDisplayedText("");
    let currentIndex = 0;

    const intervalId = setInterval(() => {
      currentIndex += 1;
      setDisplayedText(command.slice(0, currentIndex));

      if (currentIndex >= command.length) {
        clearInterval(intervalId);
        setIsTyping(false);
      }
    }, 18);

    return () => clearInterval(intervalId);
  }, [command]);

  if (!command) return null;

  return (
    <div className="flex items-center font-mono text-sm sm:text-base mb-4 text-[hsl(var(--foreground))]">
      <span className="text-[hsl(var(--primary))] mr-2 font-bold">
        {PROFILE_INFO.terminalPrompt}:~$
      </span>
      <span>{displayedText}</span>
      {isTyping && (
        <span className="inline-block w-2 h-5 bg-[hsl(var(--primary))] ml-1 animate-blink align-middle" />
      )}
    </div>
  );
};

export default CommandLine;
