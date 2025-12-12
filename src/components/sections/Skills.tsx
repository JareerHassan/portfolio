"use client";
import { skills } from '@/lib/data';
import { icons } from '@/components/icons';
import { useLanguage } from '@/contexts/language-context';

const Skills = () => {
  const { dictionary } = useLanguage();
  return (
    <section id="skills" className="py-24 sm:py-32">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold font-headline tracking-tight text-center sm:text-4xl mb-12">
          {dictionary.skills.title}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {skills.map((skill) => {
            const Icon = icons[skill.icon];
            return (
              <div
                key={skill.name}
                className="group flex flex-col items-center justify-center p-6 bg-background/30 backdrop-blur-lg border border-white/10 rounded-2xl transition-all duration-300 hover:border-primary hover:-translate-y-2"
              >
                <Icon className="h-16 w-16 text-primary transition-transform duration-300 group-hover:scale-110" />
                <p className="mt-4 text-lg font-medium text-foreground">{skill.name}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
