"use client";
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import ThreeScene from '../ThreeScene';
import { useLanguage } from '@/contexts/language-context';
import { motion } from 'framer-motion';

const Hero = ({ onContactClick }: { onContactClick: () => void }) => {
  const { dictionary } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.5,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section id="home" className="relative h-screen flex items-center overflow-hidden">
      <ThreeScene />
      <div className="relative z-10 container mx-auto px-4">
        <motion.div 
          className="max-w-3xl"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 
            className="text-4xl md:text-6xl font-bold font-headline tracking-tighter"
            variants={itemVariants}
          >
            <span className="text-muted-foreground">{dictionary.hero.greeting}</span>{' '}
            <span className="text-primary">{dictionary.hero.name}</span>
          </motion.h1>
          <motion.p 
            className="mt-4 text-xl md:text-2xl text-foreground"
            variants={itemVariants}
          >
            {dictionary.hero.title}
          </motion.p>
          <motion.p 
            className="mt-2 text-lg md:text-xl text-muted-foreground max-w-2xl"
            variants={itemVariants}
          >
            {dictionary.hero.subtitle}
          </motion.p>
          <motion.div variants={itemVariants}>
            <Button size="lg" className="mt-8 group" onClick={onContactClick}>
              {dictionary.hero.contactBtn}
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
