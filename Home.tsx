import HeroSection from '@/components/HeroSection';
import StageSection from '@/components/StageSection';
import PrincipleSection from '@/components/PrincipleSection';
import FinalSection from '@/components/FinalSection';

/**
 * Ethereal Minimalism Design
 * - Palette: Рассвет (Dawn) - бежевый, кремовый, золотистый
 * - Typography: Cormorant Garamond (заголовки) + Lato (текст)
 * - Layout: Вертикальное путешествие с плавными анимациями
 * - Effects: Мягкие тени, световые лучи, параллакс
 */

export default function Home() {
  const stage1Points = [
    'Определите идеального подписчика — создайте его портрет',
    'Сформулируйте "Большое Обещание" в одном предложении',
    'Приведите профиль в порядок с ключевыми словами',
    'Создайте вечнозеленый пин-пост с вашей миссией',
  ];

  const stage2Points = [
    'Выберите формат: PDF-гайд или чек-лист',
    'Создайте магнит в Canva с реальной пользой',
    'Дайте действия, а не теорию: "Шаг 1. Выпишите..."',
    'Добавьте soft CTA с предложением консультации',
  ];

  const stage3Points = [
    '"Принцип за 60 секунд" — объясняйте термины на пальцах',
    '"Вопрос из ЛС" — разбирайте реальные вопросы',
    '"Книжная полка" — зачитывайте тезисы и комментируйте',
    '"Философия в деле" — связывайте помощь детям с бизнесом',
  ];

  const stage4Points = [
    'Проведите первый эфир-знакомство за 3 дня до анонса',
    'Участвуйте в тематических группах без спама',
    'Готовьте шаблоны ответов в ЛС для быстрого диалога',
    'Предлагайте следующий шаг: звонок, эфир или программу',
  ];

  return (
    <main className="w-full bg-background">
      {/* Hero Section */}
      <HeroSection />

      {/* Stage 1: Foundation */}
      <StageSection
        stage={1}
        title="Фундамент и Фокус"
        subtitle="Неделя 1"
        description="Перед тем как звать людей, нужно подготовить дом. Определите своего идеального подписчика, сформулируйте большое обещание и приведите профиль в порядок."
        imageSrc="/images/foundation.jpg"
        imageAlt="Фундамент и основа"
        points={stage1Points}
        imagePosition="right"
      />

      {/* Stage 2: Lead Magnet */}
      <StageSection
        stage={2}
        title="Сильный Лид-Магнит"
        subtitle="Неделя 1-2"
        description="Создайте подарок за подписку, который решает одну конкретную болевую точку. Это должен быть реальный чек-лист с действиями, а не теория."
        imageSrc="/images/magnet.jpg"
        imageAlt="Лид-магнит"
        points={stage2Points}
        imagePosition="left"
      />

      {/* Stage 3: Content Plan */}
      <StageSection
        stage={3}
        title="Контент, Который Цепляет"
        subtitle="Неделя 2-4"
        description="Снимайте короткие видео и делайте посты-опросы. Правило 80/20: 80% — польза и философия, 20% — рассказ о системе. Используйте пять контент-столпов."
        imageSrc="/images/content.jpg"
        imageAlt="Контент-создание"
        points={stage3Points}
        imagePosition="right"
      />

      {/* Stage 4: Launch */}
      <StageSection
        stage={4}
        title="Запуск Привлечения"
        subtitle="Неделя 3-4"
        description="От контента к диалогу. Проведите первый эфир, участвуйте в сообществах и создайте систему ответов в ЛС, которая запускает диалог."
        imageSrc="/images/communication.jpg"
        imageAlt="Коммуникация и диалог"
        points={stage4Points}
        imagePosition="left"
      />

      {/* Principle Section */}
      <PrincipleSection />

      {/* Final Section */}
      <FinalSection />

      {/* Footer */}
      <footer className="relative w-full py-12 bg-secondary/30 border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <p className="text-foreground/70 mb-2">
            Создано с заботой о вашем успехе
          </p>
          <p className="text-sm text-foreground/50">
            © 2024 СТЭП-Брейфинг. Все права защищены.
          </p>
        </div>
      </footer>
    </main>
  );
}
