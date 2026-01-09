import { motion } from 'framer-motion';

export default function PrincipleSection() {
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
    <section className="relative w-full py-24 md:py-32 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Content */}
          <motion.div variants={containerVariants}>
            <motion.div className="mb-8" variants={itemVariants}>
              <div className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
                Ключевой Принцип
              </div>
            </motion.div>

            <motion.h2
              className="text-4xl md:text-5xl font-bold text-foreground mb-6"
              variants={itemVariants}
            >
              Говорите конкретно, а не абстрактно
            </motion.h2>

            <motion.p
              className="text-xl text-foreground/70 mb-8 leading-relaxed"
              variants={itemVariants}
            >
              Не говорите абстрактно о "мощной системе". Говорите конкретно о проблемах и решениях вашего идеального подписчика, используя инструменты системы как ответы.
            </motion.p>

            <motion.div className="space-y-6" variants={containerVariants}>
              <motion.div
                className="p-6 rounded-lg bg-secondary/50 border border-border"
                variants={itemVariants}
              >
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  Лид-магнит — это начало разговора
                </h3>
                <p className="text-foreground/70">
                  Каждый, кто его скачал, уже проявил интерес к систематизации. Ваша задача — задать следующий вопрос и предложить следующий шаг.
                </p>
              </motion.div>

              <motion.div
                className="p-6 rounded-lg bg-secondary/50 border border-border"
                variants={itemVariants}
              >
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  Не конец продажи, а начало диалога
                </h3>
                <p className="text-foreground/70">
                  Каждое взаимодействие — это возможность лучше понять вашего подписчика и предложить ему именно то, что ему нужно.
                </p>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div
            className="relative w-full aspect-square rounded-lg overflow-hidden soft-shadow"
            variants={itemVariants}
          >
            <img
              src="/images/principle.jpg"
              alt="Ключевой принцип"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent pointer-events-none" />
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 light-ray rounded-full blur-3xl opacity-30 pointer-events-none" />
    </section>
  );
}
