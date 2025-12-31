import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface AnimeCardProps {
  image: string;
  title: string;
  description: string;
  onSelect: () => void;
  className?: string;
  index: number;
}

export function AnimeCard({ image, title, description, onSelect, className, index }: AnimeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      className={cn("h-full", className)}
    >
      <Card className="overflow-hidden h-full border-2 border-primary/20 hover:border-primary/60 transition-colors duration-300 bg-white/80 dark:bg-black/40 backdrop-blur-sm group cursor-pointer" onClick={onSelect}>
        <div className="relative aspect-square overflow-hidden">
          <motion.img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            whileHover={{ scale: 1.1 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-4">
            <span className="text-white font-script text-2xl">Choose Me!</span>
          </div>
        </div>
        <CardContent className="p-6 text-center">
          <h3 className="font-script text-3xl mb-2 text-primary">{title}</h3>
          <p className="text-muted-foreground font-sans">{description}</p>
        </CardContent>
        <CardFooter className="justify-center pb-6">
          <Button 
            onClick={(e) => {
              e.stopPropagation();
              onSelect();
            }}
            className="bg-primary hover:bg-primary/80 text-white rounded-full px-8 animate-pulse-glow"
          >
            Select This Dream
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
