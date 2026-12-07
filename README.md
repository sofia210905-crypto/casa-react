# CASA — вёрстка макета на React (вариант 14)

Вёрстка макета «CASA» на React: шапка с навигацией, главный экран, переключение между разделами меню. Вместо содержимого разделов пока стоят заглушки.

**Стек:** React 19, Vite 7, React Router 7, CSS Modules.

## Запуск

Нужен Node.js 20.19+ или 22+ (проверить: `node -v`).

```bash
git clone <ссылка-на-репозиторий>
cd casa-react
npm install
npm run dev
```

Открыть http://localhost:5173.

## Навигация

| Пункт меню | Адрес |
| ---------- | ----- |
| Старт | `/` |
| Интерьер | `/interior` |
| Предметы | `/items` |
| Идеи | `/ideas` |
| Журнал | `/journal` |
| Контакты | `/contacts` |
| Кнопка «Выбрать» | `/choose` |

## Структура

```
src/
├── main.jsx            точка входа + роутер
├── App.jsx             маршруты
├── config/navigation.js  список разделов меню
├── styles/             цвета из макета и глобальные стили
├── components/         Layout, Header, Button
└── pages/              HomePage (макет), SectionPage (заглушка)
```
