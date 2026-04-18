import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import confetti from "canvas-confetti";
import { toast } from "@/hooks/use-toast";
import { AnimeCard } from "@/components/anime-card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Play, Pause } from "lucide-react";

// Assets
import heroImage from "@assets/generated_images/anime_couple_watching_fireworks.png";
import dinnerImage from "@assets/generated_images/anime_style_candle_lit_dinner.png";
import giftImage from "@assets/generated_images/anime_style_cute_gift_box.png";
import travelImage from "@assets/generated_images/anime_style_scenic_travel.png";
import beachImage from "@assets/generated_images/anime_characters_at_a_beach_sunset.png";
import cafeImage from "@assets/generated_images/anime_characters_in_a_cozy_cafe.png";
import picnicImage from "@assets/generated_images/anime_style_starry_sky_picnic.png";
import gamingImage from "@assets/generated_images/anime_style_gaming_setup_characters.png";
import movieImage from "@assets/generated_images/anime_movie_date.png";
import mountainImage from "@assets/generated_images/anime_mountain_travel.png";
import friendsImage from "@assets/generated_images/anime_friends_bench.png";
import bgm from "@assets/Hello_Movie_Bgm_Ringtone_Download_-_MobCup.Com.Co_1776493774791.mp3";
import recordImage from "@assets/antique-gramophone-vintage-music-player_191095-82902_1776493936523.avif";

export default function Home() {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [hasNotified, setHasNotified] = useState(false);
  const targetRef = useRef<HTMLDivElement>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      
      // Try to autoplay the background music
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch((error) => {
            console.log("Autoplay prevented by browser. User needs to interact first.", error);
            setIsPlaying(false);
          });
      }
    }
  }, []);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.2]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 200]);

  const handleSelect = (option: string) => {
    if (hasNotified) return;
    setSelectedOption(option);
    setIsDialogOpen(true);
  };

  const confirmSelection = async () => {
    setIsDialogOpen(false);
    setHasNotified(true);

    // Send email via Formspree if it's not the "Just Friends" option
    if (selectedOption !== "Just Friends") {
      try {
        await fetch("https://formspree.io/f/mvzdarjl", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: `Your girlfriend selected: ${selectedOption}`,
            option: selectedOption,
            _subject: "New Year's Date Selection!",
          }),
        });
      } catch (error) {
        console.error("Error sending notification", error);
      }
    }

    // Confetti Explosion
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) =>
      Math.random() * (max - min) + min;

    const interval: any = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      });
    }, 250);
  };

  const options = [
    {
      title: "Romantic Dinner",
      description:
        "A candle-lit evening with just the two of us, good food, and better company.",
      image: dinnerImage,
    },
    {
      title: "Surprise Gift",
      description: "A mysterious box wrapped with charm. What could be inside?",
      image: giftImage,
    },
    {
      title: "Mini Getaway",
      description:
        "Let's pack our bags and escape to somewhere beautiful for the weekend.",
      image: travelImage,
    },
    {
      title: "Beach Sunset Walk",
      description:
        "Walking hand-in-hand along the shore as the sun dips below the horizon.",
      image: beachImage,
    },
    {
      title: "Cozy Cafe Date",
      description:
        "Sharing warm drinks and quiet conversation in our favorite little spot.",
      image: cafeImage,
    },
    {
      title: "Starry Night Picnic",
      description:
        "Watching the stars together under a cozy blanket in the cool night air.",
      image: picnicImage,
    },
    {
      title: "Gaming Marathon",
      description:
        "Conquering worlds and setting high scores together all night long.",
      image: gamingImage,
    },
    {
      title: "Romantic Movie Night",
      description:
        "Cuddled up on the couch watching our favorite films until we fall asleep.",
      image: movieImage,
    },
    {
      title: "Mountain Adventure",
      description:
        "Breathing the crisp mountain air, hiking through beautiful trails, and enjoying nature together.",
      image: mountainImage,
    },
  ];

  return (
    <div className="min-h-screen bg-background overflow-x-hidden selection:bg-primary selection:text-white">
      {/* Hero Section */}
      <div
        ref={targetRef}
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        <motion.div
          style={{ opacity, scale, y }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-black/30 z-10" />
          <img
            src={heroImage}
            alt="New Year Hero"
            className="w-full h-full object-cover"
          />
        </motion.div>

        <div className="relative z-20 text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="font-script text-6xl md:text-8xl lg:text-9xl text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)] mb-4"
          >
            I'll Be Waiting
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="font-sans text-2xl md:text-4xl text-white/90 font-light tracking-widest uppercase"
          >
            My Charm
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce"
          >
            <span className="text-white text-sm tracking-widest">
              SCROLL DOWN
            </span>
          </motion.div>
        </div>
      </div>

      {/* Message Section */}
      <section className="py-24 px-4 container mx-auto text-center max-w-3xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-script text-5xl md:text-6xl text-primary mb-8">
            A Special Wish
          </h2>
          <p className="font-sans text-lg md:text-xl text-muted-foreground leading-relaxed">
            I know one day you will see this message. I don't expect anything from you. I thought my affection was the most special among all, which doesn't care about so-called show-off charm. I felt you already accepted me in my imaginary. I only want one thing: emotional support from you. I know this is not a series or a movie, but it is hard to say that I am there for you. Just say one thing to me:
            <br />
            <br />
            <span className="font-bold text-primary block text-2xl md:text-3xl my-6 px-4 py-6 bg-primary/10 rounded-2xl">
              "I can wait for you, you go away I will be there for you."
            </span>
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <Button 
              size="lg" 
              className="w-full sm:w-auto text-lg px-8 py-6 rounded-full bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20" 
              onClick={async () => {
                try {
                  await fetch("https://formspree.io/f/mvzdarjl", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      message: `She clicked 'Yeah, I will ❤️'`,
                      _subject: "She said YES to hanging out!"
                    })
                  });
                } catch (e) {
                  console.error(e);
                }
                document.getElementById('options-grid')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Yeah, I will ❤️
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="w-full sm:w-auto text-lg px-8 py-6 rounded-full bg-white/50 backdrop-blur-sm" 
              onClick={async () => {
                try {
                  await fetch("https://formspree.io/f/mvzdarjl", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      message: `She clicked 'Maybe not...'`,
                      _subject: "She clicked Maybe Not..."
                    })
                  });
                } catch (e) {
                  console.error(e);
                }
                document.getElementById('just-friends')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Maybe not...
            </Button>
          </div>
          <div className="text-center mt-16">
            <span className="font-bold text-foreground text-2xl md:text-3xl">
              If you want to spend one day with me, choose among them.
            </span>
          </div>
        </motion.div>
      </section>

      {/* Options Grid */}
      <section id="options-grid" className="py-12 px-4 container mx-auto mt-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {options.map((opt, idx) => (
            <AnimeCard
              key={idx}
              index={idx}
              image={opt.image}
              title={opt.title}
              description={opt.description.replace(/love/gi, "charm")}
              onSelect={() => handleSelect(opt.title)}
            />
          ))}
        </div>
      </section>

      {/* Just Friends Option */}
      <section id="just-friends" className="px-4 container mx-auto pb-32">
        <div className="max-w-md mx-auto">
          <AnimeCard
            index={options.length}
            image={friendsImage}
            title="Just Friends"
            description="No pressure, I won't force anything. It's okay to just be friends. I'll always be there for you, still hoping for that last moment."
            onSelect={() => handleSelect("Just Friends")}
          />
        </div>
      </section>

      {/* Confirmation Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md bg-white/95 backdrop-blur-xl border-none">
          <DialogHeader>
            <DialogTitle className="font-script text-4xl text-center text-primary">
              Are you sure?
            </DialogTitle>
            <DialogDescription className="text-center text-lg pt-4">
              You're choosing{" "}
              <span className="font-bold text-foreground">
                "{selectedOption}"
              </span>
              .
              <br />
              Once you confirm, I'll know exactly what you want! ❤️
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-center gap-4 mt-6">
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Maybe not...
            </Button>
            <Button
              className="bg-primary hover:bg-primary/90 text-white"
              onClick={confirmSelection}
            >
              Yes, I want this!
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Floating Music Player */}
      <div 
        className="fixed bottom-8 right-8 z-50 flex items-center gap-3 bg-white/80 backdrop-blur-md p-2 pr-5 rounded-full shadow-lg border border-primary/10 cursor-pointer hover:bg-white/90 transition-all hover:scale-105"
        onClick={toggleMusic}
      >
        <audio ref={audioRef} src={bgm} loop />
        
        <motion.div 
          animate={{ rotate: isPlaying ? 360 : 0 }}
          transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
          className={`relative w-12 h-12 rounded-full overflow-hidden border-2 shadow-inner flex-shrink-0 transition-colors duration-500 ${isPlaying ? 'border-primary/50' : 'border-gray-200'}`}
        >
          <img 
            src={recordImage} 
            alt="Spinning Record" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 rounded-full border-[4px] border-black/10" />
          <div className="absolute inset-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full border border-gray-300 shadow-sm flex items-center justify-center">
            <div className="w-1 h-1 bg-gray-400 rounded-full" />
          </div>
        </motion.div>

        <div className="flex flex-col justify-center">
           <span className="text-sm font-bold text-foreground leading-none mb-1">Our Song</span>
           <span className="text-[10px] text-primary uppercase tracking-wider font-bold">
             {isPlaying ? 'Playing...' : 'Paused'}
           </span>
        </div>
      </div>
    </div>
  );
}
