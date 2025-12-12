"use client";
import { useState } from 'react';
import Image from 'next/image';
import { projects as allProjects } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '../ui/button';
import { Github, ExternalLink } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';

const ITEMS_PER_PAGE = 3;

const ProjectCard = ({ project, dictionary }: { project: typeof allProjects[0], dictionary: any }) => {
  const image = PlaceHolderImages.find((img) => img.id === project.imageId);
  return (
    <div className="[perspective:1000px] group">
      <div className="relative h-full rounded-2xl shadow-lg transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
        {/* Front */}
        <div className="absolute inset-0">
          {image && (
            <Image
              src={image.imageUrl}
              alt={dictionary[project.title]}
              width={600}
              height={400}
              className="w-full h-full object-cover rounded-2xl"
              data-ai-hint={image.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-black/60 rounded-2xl flex items-end p-6">
            <h3 className="text-2xl font-bold text-white">{dictionary[project.title]}</h3>
          </div>
        </div>
        {/* Back */}
        <div className="absolute inset-0 bg-background/80 backdrop-blur-lg border border-white/10 rounded-2xl p-6 [transform:rotateY(180deg)] [backface-visibility:hidden]">
          <div className="flex flex-col h-full">
            <h3 className="text-2xl font-bold font-headline text-primary">{dictionary[project.title]}</h3>
            <p className="mt-2 text-muted-foreground flex-grow">
              {dictionary[project.description]}
            </p>
            <div className="flex flex-wrap gap-2 my-4">
              {project.tech.map((tech) => (
                <span key={tech} className="bg-primary/20 text-primary text-xs font-medium px-2.5 py-1 rounded-full">
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex items-center space-x-4 mt-auto">
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="outline">
                  <ExternalLink className="mr-2 h-4 w-4" /> Live
                </Button>
              </a>
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="outline">
                  <Github className="mr-2 h-4 w-4" /> Code
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


const Projects = () => {
  const { dictionary } = useLanguage();
  const [visibleItems, setVisibleItems] = useState(ITEMS_PER_PAGE);

  const loadMore = () => {
    setVisibleItems((prev) => prev + ITEMS_PER_PAGE);
  };

  const visibleProjects = allProjects.slice(0, visibleItems);

  return (
    <section id="projects" className="py-24 sm:py-32">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold font-headline tracking-tight text-center sm:text-4xl mb-12">
          {dictionary.projects.title}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 h-[400px]">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} dictionary={dictionary.projectCards} />
          ))}
        </div>
        {visibleItems < allProjects.length && (
          <div className="text-center mt-12">
            <Button size="lg" onClick={loadMore}>
              {dictionary.projects.loadMore}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
