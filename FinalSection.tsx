import { motion } from 'framer-motion';

export default function FinalSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Background Image */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.2 }}
      >
        <img
          src="/images/final.jpg"
          alt="Успех и достижение"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/40 to-background/60" />
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative z-10 container mx-auto px-4 py-20 flex flex-col items-center justify-center text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Main Title */}
        <motion.h2
          className="text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-6 leading-tight"
          variants={itemVariants}
        >
          100 подписчиков
        </motion.h2>

        {/* Subtitle */}
        <motion.h3
          className="text-2xl md:text-4xl font-light text-foreground/80 mb-8 max-w-3xl"
          variants={itemVariants}
        >
          — только начало
        </motion.h3>

        {/* Main Message */}
        <motion.p
          className="text-xl md:text-2xl text-foreground/70 max-w-2xl mb-12 leading-relaxed"
          variants={itemVariants}
        >
          Вы создадите не просто аудиторию, а сообщество единомышленников, входящих в систему через ваше лидерство.
        </motion.p>

        {/* Emphasis */}
        <motion.div
          className="mb-12 p-8 rounded-lg bg-primary/10 border border-primary/30 max-w-2xl"
          variants={itemVariants}
        >
          <p className="text-lg text-foreground/80 italic">
            У вас есть все глубинные основы для того, чтобы создать сильное сообщество и помочь людям систематизировать свои знания и опыт.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          variants={itemVariants}
        >
          <motion.button
            className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors duration-300 soft-shadow"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Начать прямо сейчас
          </motion.button>
          <motion.button
            className="px-8 py-4 bg-transparent border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Узнать больше
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
}
