/** Разделы сайта: из этого списка строятся меню и маршруты */
export const NAV_ITEMS = [
  { path: '/', label: 'Старт' },
  { path: '/interior', label: 'Интерьер', title: 'Интерьер' },
  { path: '/items', label: 'Предметы', title: 'Предметы' },
  { path: '/ideas', label: 'Идеи', title: 'Идеи' },
  { path: '/journal', label: 'Журнал', title: 'Журнал' },
  { path: '/contacts', label: 'Контакты', title: 'Контакты' },
];

/** Раздел для кнопки «Выбрать» */
export const CHOOSE_ITEM = { path: '/choose', title: 'Выбрать' };

/** Все разделы-заглушки (кроме главной) */
export const SECTION_PAGES = [...NAV_ITEMS.filter((item) => item.path !== '/'), CHOOSE_ITEM];
