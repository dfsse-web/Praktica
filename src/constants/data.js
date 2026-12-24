// src/constants/data.js
const make = (prefix, names) =>
  names.map((title, i) => ({ id: `${prefix}${i}`, title, artist: 'VOLNA', duration: `3:${24 + i * 7}` }));

export const playlists = [
  { id: '1', title: 'Любимые треки', tracks: make('a', ['Тёплый свет', 'Над водой', 'Снова дома', 'Лёгкий воздух']) },
  { id: '2', title: 'Для прогулки', tracks: make('b', ['Вдоль реки', 'Шаг за шагом', 'Город просыпается', 'Ветер в спину']) },
  { id: '3', title: 'Спокойный вечер', tracks: make('c', ['После дождя', 'В свете лампы', 'Сумерки', 'Тишина']) },
];