"use client";
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useLanguage } from '@/contexts/language-context';
import { motion } from 'framer-motion';

const About = () => {
  const { dictionary } = useLanguage();
  const avatar = PlaceHolderImages.find((img) => img.id === 'developer-avatar');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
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
    <section id="about" className="py-24 sm:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          className="bg-background/30 backdrop-blur-lg border border-white/10 rounded-2xl p-8 md:p-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          <motion.h2 
            className="text-3xl font-bold font-headline tracking-tight sm:text-4xl text-center mb-12"
            variants={itemVariants}
          >
            {dictionary.about.title}
          </motion.h2>
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <motion.div 
              className="relative w-48 h-48 md:w-64 md:h-64 mb-8 md:mb-0 flex-shrink-0"
              variants={itemVariants}
            >
              {avatar && (
                <Image
                  src={avatar.imageUrl}
                  alt={avatar.description}
                  width={256}
                  height={256}
                  className="rounded-full object-cover border-4 border-primary shadow-lg"
                  data-ai-hint={avatar.imageHint}
                />
              )}
            </motion.div>
            <motion.div 
              className="text-lg text-muted-foreground space-y-4 max-w-3xl text-center md:text-left"
              variants={itemVariants}
            >
              <p>{dictionary.about.p1}</p>
              <p>{dictionary.about.p2}</p>
              <p>{dictionary.about.p3}</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
