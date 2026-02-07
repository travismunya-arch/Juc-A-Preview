import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import arsenalLogo from "@/assets/arsenal-logo.png";
import smokeBg from "@/assets/smoke-bg.jpeg";
import bgmUrl from "@/assets/bgm.mp3?url";
import confetti from "canvas-confetti";
import { Heart } from "lucide-react";

// Sound effect hook
function useSound(url: string, loop = false, volume = 1.0) {
  const audio = useRef(new Audio(url));
  
  useEffect(() => {
    audio.current.loop = loop;
    audio.current.volume = volume;
  }, [url, loop, volume]);

  const play = () => {
    audio.current.currentTime = 0;
    audio.current.play().catch((e) => console.log("Audio play failed", e));
  };

  const stop = () => {
    audio.current.pause();
    audio.current.currentTime = 0;
  };

  const fadeOut = () => {
    const fadeInterval = setInterval(() => {
        if (audio.current.volume > 0.1) {
            audio.current.volume -= 0.1;
        } else {
            audio.current.volume = 0;
            audio.current.pause();
            clearInterval(fadeInterval);
        }
    }, 200);
  };

  return { play, stop, fadeOut };
}

export default function Home() {
  const [step, setStep] = useState<"intro" | "q1" | "q2" | "success" | "fail">("intro");
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [showContract, setShowContract] = useState(false);
  
  const bgm = useSound(bgmUrl, true, 0.4); 
  // Voiceover removed per request

  // Start BGM on first interaction
  const startExperience = () => {
    bgm.play();
    setStep("q1");
  };

  // Fireworks effect
  const triggerFireworks = () => {
    const duration = 5000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  // Handle ending states
  useEffect(() => {
    if (step === "fail") {
      triggerFireworks();
    }
    if (step === "success") {
      triggerFireworks();
      setTimeout(() => setShowContract(true), 1500); // Reveal contract after a moment
    }
  }, [step]);

  // Handle "Arsenal" button evasion
  const moveButton = () => {
    const x = Math.random() * 200 - 100; // -100 to 100
    const y = Math.random() * 200 - 100;
    setNoButtonPos({ x, y });
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black text-white font-sans selection:bg-red-600 selection:text-white">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0">
        <img src={smokeBg} alt="Background" className="w-full h-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/80" />
      </div>

      {/* Floating Hearts Animation (Background) */}
      {step === "success" && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: "110vh", x: Math.random() * 100 + "vw", opacity: 0 }}
              animate={{ 
                y: "-10vh", 
                opacity: [0, 1, 0],
                x: `calc(${Math.random() * 100}vw + ${Math.random() * 100 - 50}px)` 
              }}
              transition={{ 
                duration: Math.random() * 5 + 5, 
                repeat: Infinity, 
                delay: Math.random() * 5,
                ease: "linear"
              }}
              className="absolute text-red-500/30"
            >
              <Heart size={Math.random() * 50 + 20} fill="currentColor" />
            </motion.div>
          ))}
        </div>
      )}

      {/* Hero Logo Layer - Translucent Blend */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <motion.img
          src={arsenalLogo}
          alt="Arsenal Logo"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.2, scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="w-[80vw] max-w-[600px] h-auto mix-blend-screen blur-[1px]"
        />
      </div>

      {/* Watermark - Majestic Text */}
      <div className="fixed bottom-4 left-0 right-0 z-50 text-center pointer-events-none opacity-20">
        <p className="text-white text-lg md:text-xl font-['Cinzel_Decorative'] tracking-widest drop-shadow-lg">
          Made by Trae
        </p>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-6 text-center">
        <AnimatePresence mode="wait">
          
          {/* Step 0: Intro */}
          {step === "intro" && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-md w-full space-y-8"
            >
              <h1 className="text-6xl md:text-8xl font-bold tracking-tight text-white drop-shadow-[0_0_25px_rgba(255,255,255,0.4)]">
                Hey Babe
              </h1>
              <p className="text-2xl md:text-3xl text-white font-light drop-shadow-md">
                I have a very serious question...
              </p>
              <Button 
                onClick={startExperience}
                className="bg-red-600 hover:bg-red-700 text-white text-xl px-10 py-8 rounded-full shadow-[0_0_30px_rgba(220,38,38,0.5)] hover:shadow-[0_0_50px_rgba(220,38,38,0.8)] transition-all duration-300 transform hover:scale-105 border-2 border-red-500/50 cursor-pointer"
              >
                Proceed to Inquiry
              </Button>
            </motion.div>
          )}

          {/* Step 1: Chocolate Question */}
          {step === "q1" && (
            <motion.div
              key="q1"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="max-w-lg w-full space-y-10"
            >
              <Card className="bg-black/60 backdrop-blur-md border border-white/10 p-10 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.8)]">
                <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-8 text-white drop-shadow-lg">
                  Will you buy me a year's supply of chocolate? 🍫
                </h2>
                <div className="flex justify-center">
                  <Button
                    onClick={() => setStep("q2")}
                    className="bg-green-600 hover:bg-green-700 text-white text-2xl px-16 py-6 rounded-xl w-full max-w-[240px] transition-all transform hover:scale-105 shadow-xl cursor-pointer border-2 border-green-400/30"
                  >
                    YES!
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}

          {/* Step 2: Girlfriend vs Arsenal */}
          {step === "q2" && (
            <motion.div
              key="q2"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="max-w-xl w-full space-y-10"
            >
              <Card className="bg-black/60 backdrop-blur-md border border-white/10 p-10 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-visible">
                <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-12 text-white drop-shadow-lg">
                  Who do you love more? <br />
                  <span className="text-red-400 drop-shadow-md">Your Girlfriend</span> or <span className="text-red-300 drop-shadow-md">Arsenal</span>?
                </h2>
                <div className="flex flex-col md:flex-row gap-8 justify-center items-center min-h-[150px]">
                  {/* Correct Option */}
                  <Button
                    onClick={() => setStep("success")}
                    className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-500 hover:to-pink-500 text-white text-xl px-10 py-8 rounded-xl w-56 shadow-[0_0_30px_rgba(255,100,100,0.4)] z-20 cursor-pointer border border-white/20"
                  >
                    Nicole ❤️
                  </Button>

                  {/* Impossible Option */}
                  <motion.div
                    animate={{ x: noButtonPos.x, y: noButtonPos.y }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    onHoverStart={moveButton}
                    onTouchStart={moveButton}
                  >
                    <Button
                      onClick={() => setStep("fail")}
                      className="bg-gray-800/80 hover:bg-gray-700/80 text-gray-300 text-xl px-10 py-8 rounded-xl w-56 border border-gray-600 cursor-not-allowed"
                    >
                      Arsenal ⚽️
                    </Button>
                  </motion.div>
                </div>
              </Card>
            </motion.div>
          )}

          {/* Success State */}
          {step === "success" && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-3xl w-full text-center space-y-8 flex flex-col items-center"
            >
              {!showContract ? (
                <h1 className="text-7xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-br from-red-500 via-white to-red-500 drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]">
                  YAYYY!!!
                </h1>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 50, rotateX: 90 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ type: "spring", stiffness: 100 }}
                  className="w-full max-w-lg"
                >
                  <Card className="bg-[#fff9e6] text-black p-8 rounded-sm shadow-2xl border-4 border-double border-red-900 relative overflow-hidden transform rotate-1">
                    {/* Seal */}
                    <div className="absolute top-4 right-4 w-24 h-24 rounded-full bg-red-800 flex items-center justify-center shadow-lg border-2 border-red-600 border-dashed opacity-80 rotate-12">
                       <span className="text-white font-bold text-xs uppercase text-center leading-none">Official<br/>Love<br/>Seal</span>
                    </div>
                    
                    <h2 className="text-3xl font-serif font-bold text-red-900 border-b-2 border-red-900/20 pb-4 mb-6 uppercase tracking-widest">
                      Binding Contract
                    </h2>
                    
                    <div className="text-left font-serif space-y-4 text-lg leading-relaxed opacity-90">
                      <p>
                        <strong>This document certifies that:</strong>
                      </p>
                      <p className="italic text-center text-xl font-bold text-red-800">
                        The Boyfriend
                      </p>
                      <p>
                        Has officially chosen <strong>Nicole</strong> over Arsenal FC, and hereby agrees to the following terms:
                      </p>
                      <ul className="list-disc pl-6 space-y-2 text-base">
                        <li>Acknowledge Nicole as the #1 priority (above football).</li>
                        <li>Provide 1 Year Supply of Chocolate (Premium Quality).</li>
                        <li>Give unlimited hugs upon request.</li>
                      </ul>
                    </div>

                    <div className="mt-8 pt-4 border-t border-black/20 flex justify-between items-end font-handwriting">
                      <div className="text-center">
                         <div className="font-['Great_Vibes'] text-2xl text-red-700">Nicole</div>
                         <div className="text-xs uppercase tracking-wider text-gray-500 mt-1">Signed by Partner</div>
                      </div>
                      <div className="text-center opacity-50">
                         <div className="h-8 border-b border-black w-32 mb-1"></div>
                         <div className="text-xs uppercase tracking-wider text-gray-500">Sign Here</div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Fail State (The End) */}
          {step === "fail" && (
            <motion.div
              key="fail"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-3xl w-full text-center"
            >
              <h1 className="text-8xl md:text-[10rem] font-black text-red-600 tracking-tighter drop-shadow-[0_0_50px_rgba(255,0,0,0.8)]">
                THE END.
              </h1>
              <p className="text-3xl mt-8 text-gray-300 drop-shadow-md">
                (You clicked the impossible button... impressive, but wrong. 😤)
              </p>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* Footer Music Control Hint (Optional) */}
      <div className="absolute bottom-4 right-4 z-20 opacity-40 text-xs text-gray-400">
        Sound On 🔊
      </div>
    </div>
  );
}
