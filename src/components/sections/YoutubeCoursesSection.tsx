"use client";

import Image from "next/image";
import { siteData } from "@/lib/data";
import { useLanguage } from "@/contexts/LanguageContext";
import SectionTitle from "../SectionTitle";
import { Button } from "../ui/button";
import { Star, Youtube } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import GlowCard from "../GlowCard";
import FloatingShapes from "../3d/FloatingShapes";

const CourseCard = ({ course }: { course: (typeof siteData.en.courses.list)[0] }) => {
  const courseImage = PlaceHolderImages.find((img) => img.id === course.id);
  const { language } = useLanguage();
  
  const renderStars = (rating: number) => {
    return (
        <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
            <Star
            key={i}
            className={`h-5 w-5 ${
                i < Math.floor(rating) ? "text-yellow-400 fill-yellow-400" : "text-muted-foreground"
            }`}
            />
        ))}
        </div>
    )
  }

  return (
    <GlowCard className="flex flex-col h-full group p-0">
        {courseImage && (
             <div className="overflow-hidden rounded-t-lg">
                <Image
                    src={courseImage.imageUrl}
                    alt={course.title}
                    width={1280}
                    height={720}
                    className="w-full object-cover aspect-video transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={courseImage.imageHint}
                />
            </div>
        )}
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-bold font-headline text-lg flex-grow">{course.title}</h3>
        {renderStars(course.rating)}
        <p className="text-sm text-muted-foreground mt-2 flex-grow">{course.description}</p>
        <Button asChild className="w-full mt-4">
          <a href={course.link} target="_blank" rel="noopener noreferrer">
            <Youtube className="me-2 h-4 w-4" />
            {siteData[language].courses.cta}
          </a>
        </Button>
      </div>
    </GlowCard>
  );
};


const YoutubeCoursesSection = () => {
  const { language, direction } = useLanguage();
  const data = siteData[language].courses;
  const channelData = data.channel;
  const channelImage = PlaceHolderImages.find((img) => img.id === "channel_main");

  return (
    <section id="courses" className="relative w-full py-20 md:py-32 bg-card/40 overflow-hidden">
      <FloatingShapes />
      <div className="container mx-auto px-4" dir={direction}>
        <SectionTitle>{data.title}</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.list.map((course) => (
                <CourseCard key={course.id} course={course} />
            ))}
        </div>
        <div className="mt-12">
            <GlowCard>
                <div className="grid lg:grid-cols-2 gap-8 items-center">
                    {channelImage && (
                        <div className="overflow-hidden rounded-lg">
                            <Image
                                src={channelImage.imageUrl}
                                alt={channelData.title}
                                width={1280}
                                height={720}
                                className="w-full object-cover transition-transform duration-300 hover:scale-105 aspect-video"
                                data-ai-hint={channelImage.imageHint}
                            />
                        </div>
                    )}
                    <div>
                        <h3 className="text-2xl md:text-3xl font-bold font-headline text-glow-primary">{channelData.title}</h3>
                        <p className="text-muted-foreground mt-4">{channelData.description}</p>
                        <Button asChild size="lg" className="mt-6 shadow-neon-cyan">
                            <a href={channelData.link} target="_blank" rel="noopener noreferrer">
                            <Youtube className="me-2 h-5 w-5" />
                            {data.cta}
                            </a>
                        </Button>
                    </div>
                </div>
            </GlowCard>
        </div>
      </div>
    </section>
  );
};

export default YoutubeCoursesSection;
