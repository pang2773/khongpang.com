import animals from './animals.js';
import colors from './colors.js';
import numbers from './numbers.js';
import logic from './logic.js';
import memory from './memory.js';
import body from './body.js';
import shapes from './shapes.js';
import weather from './weather.js';

export const lessonList = [
  animals,
  colors,
  numbers,
  logic,
  memory,
  body,
  shapes,
  weather,
];

export const lessonsById = Object.fromEntries(
  lessonList.map(lesson => [lesson.id, lesson])
);
