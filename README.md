# REAND_X

<p align="right">
  <b>🇷🇺 RU</b> | <a href="README_en.md">🇺🇸 EN</a>
</p>

![Static Badge](https://img.shields.io/badge/Kievsky332-REAND_X-pink)
![GitHub top language](https://img.shields.io/github/languages/top/Kievsky332/REAND_X)
![GitHub license](https://img.shields.io/github/license/Kievsky332/REAND_X)

---

REAND_X — веб-приложение для генерации случайных координат в пределах заданного радиуса от выбранной точки.

> При разработке использовался нейросетевой ассистент.

---

## Возможности

- Выбор центра поиска кликом по интерактивной карте.
- Настройка радиуса поиска от 1 до 100 км.
- Генерация случайной точки внутри выбранного радиуса.
- Просмотр координат на карте и копирование их в буфер обмена.
- Повторная генерация точки.

---

## Технологии

- **Vue 3** — интерфейс приложения.
- **Vue Router** — переходы между страницами.
- **MapLibre GL JS** — интерактивная карта и отображение радиуса.
- **OpenStreetMap** — тайлы карты.
- **Vite** — запуск сервера разработки и сборка.

Для показа сгенерированной точки также используется Google Maps Embed.

---

## Требования

- Node.js `^22.18.0` или `>=24.12.0`.
- npm.

---

## Запуск локально

1. Клонируйте репозиторий и перейдите в его папку:

   ```sh
   git clone https://github.com/Kievsky332/REAND_X.git
   cd REAND_X
   ```

2. Установите зависимости:

   ```sh
   npm install
   ```

3. Запустите сервер разработки:

   ```sh
   npm run dev
   ```

Vite выведет локальный адрес приложения в терминал.

---

## Сборка

Создать production-сборку:

```sh
npm run build
```

Локально посмотреть собранную версию:

```sh
npm run preview
```

Публикация на GitHub Pages:

```sh
npm run deploy
```

Скрипт собирает приложение, создаёт `dist/404.html` для маршрутов Vue Router и публикует `dist/` в ветку `gh-pages`.

---

## Структура проекта

```text
REAND_X/
├── public/                 # Статические файлы
├── scripts/                # Вспомогательные скрипты
├── src/
│   ├── assets/             # Стили и ресурсы
│   ├── components/         # Vue-компоненты
│   ├── layouts/            # Общие макеты страниц
│   ├── pages/              # Страницы приложения
│   ├── router/             # Настройки Vue Router
│   ├── App.vue
│   └── main.js             # Точка входа
├── index.html
├── package.json
└── vite.config.js
```
<p align="center">
  <sub>© 2026 kievsky332<br> Сделано с  ❤️ </sub>
</p>
