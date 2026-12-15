# portfolio-consulting.uz

Сайт Portfolio Consulting. Next.js 16 (App Router) + Tailwind CSS v4.
Узбекская версия (латиница) — в корне, русская — `/ru`.

## Запуск
Нужен Node.js 22.

    npm ci
    npm run dev                   # http://localhost:3000
    npm run build && npm start    # прод-сборка

## Структура
| путь | что |
|---|---|
| `src/app` | маршруты, `/admin`, API |
| `src/views` | страницы |
| `src/components` | компоненты, формы |
| `src/content` | статьи, страны, лендинги, квиз |
| `src/lib/forms.ts` | вопросы анкет |
| `src/lib/i18n.ts` | домен, контакты, языки |
| `src/app/api/lead/route.ts` | приём заявок: админка, CRM, Telegram |
| `docs/brand` | логотипы |

## Переменные окружения
`.env` содержит тестовый вход в админку `/admin`: `admin` / `admin`. Перед запуском в прод поменяйте `ADMIN_PASSWORD` и `ADMIN_SECRET`.
Telegram и CRM необязательны, описание ключей — в `.env.example`. Без них заявки сохраняются в админке.

## Деплой (Docker)
    mkdir -p data && sudo chown 1001 data
    docker compose up -d --build

Контейнер слушает `127.0.0.1:3000`, наружу — через reverse proxy с HTTPS.

## Смена домена
Поменять `DOMAIN` в `src/lib/i18n.ts`, настроить 301 со старого домена.

## IndexNow
    node scripts/indexnow.mjs     # отправляет все URL из sitemap.xml
