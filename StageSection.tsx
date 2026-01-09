import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface StageSectionProps {
  stage: number;
  title: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  points: string[];
  imagePosition?: 'left' | 'right';
  children?: ReactNode;
}

export default function StageSection({
  stage,
  title,
  subtitle,
  description,
  imageSrc,
  imageAlt,
  points,
  imagePosition = 'right',
}: StageSectionProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8 },
    },
  };

  const isImageLeft = imagePosition === 'left';

  return (
    <section className="relative w-full py-24 md:py-32 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Image - Left or Right */}
          <motion.div
            className={`relative ${isImageLeft ? 'md:order-1' : 'md:order-2'}`}
            variants={imageVariants}
          >
            <div className="relative w-full aspect-square rounded-lg overflow-hidden soft-shadow">
              <img
                src={imageSrc}
                alt={imageAlt}
                className="w-full h-full object-cover"
              />
              {/* Decorative overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent pointer-events-none" />
            </div>
          </motion.div>

          {/* Content - Right or Left */}
          <motion.div
            className={isImageLeft ? 'md:order-2' : 'md:order-1'}
            variants={containerVariants}
          >
            {/* Stage Number */}
            <motion.div
              className="flex items-center gap-4 mb-6"
              variants={itemVariants}
            >
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary">{stage}</span>
              </div>
              <div className="h-px flex-1 bg-gradient-to-r from-primary/50 to-transparent" />
            </motion.div>

            {/* Title */}
            <motion.h2
              className="text-4xl md:text-5xl font-bold text-foreground mb-4"
              variants={itemVariants}
            >
              {title}
            </motion.h2>

            {/* Subtitle */}
            <motion.h3
              className="text-xl md:text-2xl text-foreground/70 font-light mb-6"
              variants={itemVariants}
            >
              {subtitle}
            </motion.h3>

            {/* Description */}
            <motion.p
              className="text-lg text-foreground/60 mb-8 leading-relaxed"
              variants={itemVariants}
            >
              {description}
            </motion.p>

            {/* Key Points */}
            <motion.div className="space-y-4" variants={containerVariants}>
              {points.map((point, index) => (
                <motion.div
                  key={index}
                  className="flex gap-4 items-start"
                  variants={itemVariants}
                >
                  <div className="w-6 h-6 rounded-full bg-primary/30 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <p className="text-foreground/70 leading-relaxed">{point}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative light ray */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 light-ray rounded-full blur-3xl opacity-30 pointer-events-none" />
    </section>
  );
}
