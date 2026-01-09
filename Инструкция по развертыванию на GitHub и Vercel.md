# Инструкция по развертыванию на GitHub и Vercel

## 📋 Предварительные требования

- GitHub аккаунт
- Vercel аккаунт (бесплатный)
- Git установлен локально
- Node.js и pnpm установлены

## 🚀 Шаг 1: Подготовка локального репозитория

### 1.1 Распакуйте архив проекта
```bash
tar -xzf step-briefing-presentation.tar.gz
cd step-briefing-presentation
```

### 1.2 Инициализируйте Git репозиторий
```bash
git init
git config user.name "Your Name"
git config user.email "your.email@example.com"
```

### 1.3 Добавьте все файлы и сделайте первый коммит
```bash
git add .
git commit -m "Initial commit: premium presentation app with Ethereal Minimalism design"
```

## 📦 Шаг 2: Создание репозитория на GitHub

### 2.1 Создайте новый репозиторий на GitHub
1. Перейдите на [github.com/new](https://github.com/new)
2. Назовите репозиторий: `step-briefing-presentation`
3. Добавьте описание: "Premium web presentation with animations and AI-generated images"
4. Выберите "Public" (если хотите, чтобы он был доступен всем)
5. Нажмите "Create repository"

### 2.2 Добавьте remote и отправьте код
```bash
# Замените USERNAME на ваше имя пользователя GitHub
git remote add origin https://github.com/USERNAME/step-briefing-presentation.git

# Переименуйте ветку в main (если нужно)
git branch -M main

# Отправьте код на GitHub
git push -u origin main
```

## 🌐 Шаг 3: Развертывание на Vercel

### Способ 1: Через веб-интерфейс (Рекомендуется)

1. **Перейдите на [vercel.com](https://vercel.com)**
2. **Нажмите "New Project"**
3. **Импортируйте GitHub репозиторий:**
   - Нажмите "Import Git Repository"
   - Авторизуйтесь с GitHub
   - Выберите репозиторий `step-briefing-presentation`
4. **Настройте проект:**
   - Framework: Vite (должен определиться автоматически)
   - Root Directory: `./` (по умолчанию)
   - Build Command: `pnpm build`
   - Output Directory: `dist`
5. **Нажмите "Deploy"**

Vercel автоматически:
- Установит зависимости
- Соберет проект
- Развернет его на глобальной CDN
- Выдаст вам URL вроде `https://step-briefing-presentation.vercel.app`

### Способ 2: Через Vercel CLI

```bash
# Установите Vercel CLI
npm i -g vercel

# Войдите в свой аккаунт
vercel login

# Развертните проект
vercel

# Для production развертывания
vercel --prod
```

## ✅ Проверка развертывания

После развертывания:

1. **Проверьте URL:** Vercel выдаст вам ссылку на развернутый сайт
2. **Тестируйте на мобильных:** Откройте сайт на смартфоне
3. **Проверьте анимации:** Прокрутите страницу и убедитесь, что все анимации работают
4. **Проверьте изображения:** Все нейрофотографии должны загружаться корректно

## 🔄 Обновление сайта

Когда вы захотите обновить сайт:

```bash
# Внесите изменения в код
# Например, отредактируйте client/src/pages/Home.tsx

# Добавьте изменения в Git
git add .
git commit -m "Update: add new section"

# Отправьте на GitHub
git push origin main
```

**Vercel автоматически:**
- Обнаружит изменения на GitHub
- Пересоберет проект
- Развернет новую версию
- Обновит ваш сайт (обычно за 1-2 минуты)

## 🎨 Кастомизация после развертывания

### Изменение цветов
Отредактируйте `client/src/index.css`:
```css
:root {
  --primary: oklch(0.72 0.15 50);  /* Измените это значение */
  /* ... другие переменные */
}
```

### Изменение текста
Отредактируйте `client/src/pages/Home.tsx` и компоненты

### Добавление новых секций
1. Создайте новый компонент в `client/src/components/`
2. Импортируйте его в `client/src/pages/Home.tsx`
3. Добавьте в разметку

## 📊 Мониторинг

На Vercel Dashboard вы можете:
- Видеть логи развертывания
- Отслеживать производительность
- Управлять доменами
- Настраивать переменные окружения

## 🆘 Решение проблем

### Сборка не удается
```bash
# Проверьте локально
pnpm install
pnpm build

# Если есть ошибки, исправьте их и отправьте на GitHub
git add .
git commit -m "Fix: build errors"
git push origin main
```

### Изображения не загружаются
- Убедитесь, что файлы в `client/public/images/` загружены на GitHub
- Проверьте пути в коде (должны быть `/images/hero.jpg` и т.д.)

### Медленная загрузка
- Vercel автоматически оптимизирует изображения
- Убедитесь, что используете правильные форматы (JPG для фото)

## 📱 Оптимизация для мобильных

Сайт уже оптимизирован, но вы можете:
1. Использовать Chrome DevTools для тестирования на мобильных
2. Проверить скорость на [PageSpeed Insights](https://pagespeed.web.dev)
3. Убедиться, что все элементы доступны на сенсорных устройствах

## 🎉 Готово!

Ваш премиальный сайт теперь доступен в интернете и автоматически обновляется при каждом push на GitHub!

---

**Нужна помощь?**
- Документация Vercel: https://vercel.com/docs
- Документация Vite: https://vitejs.dev
- Документация React: https://react.dev
