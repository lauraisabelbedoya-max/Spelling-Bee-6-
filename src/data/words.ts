import { WordItem, Category } from '../types';

/**
 * ==============================================================================
 * VOCABULARIO DE INGLÉS BÁSICO - I.E. BELLO HORIZONTE (GRADO SEXTO)
 * Docente: Laura Isabel Bedoya
 * 
 * INSTRUCCIONES PARA LA DOCENTE:
 * Puedes agregar, modificar o eliminar palabras de esta lista fácilmente.
 * Cada elemento requiere:
 * - word: La palabra exacta en inglés (en minúsculas)
 * - translation: La traducción en español
 * - icon: Un emoji para representar la palabra
 * - category: 'colors' | 'animals' | 'family' | 'numbers'
 * - phonetics: Guía aproximada de pronunciación
 * - distractors: (Opcional) 3 opciones incorrectas para el juego de opción múltiple
 * ==============================================================================
 */
export const INITIAL_WORDS: WordItem[] = [
  // --- COLORES (COLORS) ---
  {
    id: 'w1',
    word: 'yellow',
    translation: 'amarillo',
    icon: '🟨',
    category: 'colors',
    phonetics: 'yel-ou',
    distractors: ['yelow', 'yellou', 'yeloww']
  },
  {
    id: 'w2',
    word: 'purple',
    translation: 'morado',
    icon: '🟪',
    category: 'colors',
    phonetics: 'pér-pol',
    distractors: ['purpel', 'purplee', 'perple']
  },
  {
    id: 'w3',
    word: 'orange',
    translation: 'naranja',
    icon: '🟧',
    category: 'colors',
    phonetics: 'ó-ranj',
    distractors: ['oranje', 'oreng', 'orranje']
  },
  {
    id: 'w4',
    word: 'green',
    translation: 'verde',
    icon: '🟩',
    category: 'colors',
    phonetics: 'griin',
    distractors: ['gren', 'grene', 'greenn']
  },
  {
    id: 'w5',
    word: 'black',
    translation: 'negro',
    icon: '⬛',
    category: 'colors',
    phonetics: 'blak',
    distractors: ['blac', 'blaack', 'blakc']
  },

  // --- ANIMALES (ANIMALS) ---
  {
    id: 'w6',
    word: 'rabbit',
    translation: 'conejo',
    icon: '🐰',
    category: 'animals',
    phonetics: 'rá-bit',
    distractors: ['rabit', 'rabitt', 'rabbid']
  },
  {
    id: 'w7',
    word: 'monkey',
    translation: 'mono / simio',
    icon: '🐒',
    category: 'animals',
    phonetics: 'món-ki',
    distractors: ['monki', 'monky', 'munkey']
  },
  {
    id: 'w8',
    word: 'elephant',
    translation: 'elefante',
    icon: '🐘',
    category: 'animals',
    phonetics: 'é-le-fant',
    distractors: ['elefant', 'elefante', 'elephent']
  },
  {
    id: 'w9',
    word: 'tiger',
    translation: 'tigre',
    icon: '🐯',
    category: 'animals',
    phonetics: 'tái-guer',
    distractors: ['taiger', 'tigor', 'tigre']
  },
  {
    id: 'w10',
    word: 'dolphin',
    translation: 'delfín',
    icon: '🐬',
    category: 'animals',
    phonetics: 'dól-fin',
    distractors: ['dolfin', 'dolphine', 'dolpyn']
  },

  // --- FAMILIA (FAMILY) ---
  {
    id: 'w11',
    word: 'mother',
    translation: 'madre / mamá',
    icon: '👩',
    category: 'family',
    phonetics: 'má-der',
    distractors: ['mader', 'moter', 'mothar']
  },
  {
    id: 'w12',
    word: 'father',
    translation: 'padre / papá',
    icon: '👨',
    category: 'family',
    phonetics: 'fá-der',
    distractors: ['fader', 'fater', 'fathar']
  },
  {
    id: 'w13',
    word: 'brother',
    translation: 'hermano',
    icon: '👦',
    category: 'family',
    phonetics: 'brá-der',
    distractors: ['broder', 'brader', 'brotherr']
  },
  {
    id: 'w14',
    word: 'sister',
    translation: 'hermana',
    icon: '👧',
    category: 'family',
    phonetics: 'sís-ter',
    distractors: ['cister', 'syster', 'sisterr']
  },

  // --- NÚMEROS (NUMBERS) ---
  {
    id: 'w15',
    word: 'twelve',
    translation: 'doce (12)',
    icon: '1️⃣2️⃣',
    category: 'numbers',
    phonetics: 'tüelv',
    distractors: ['tuelve', 'tuelve', 'twelv']
  },
  {
    id: 'w16',
    word: 'fifteen',
    translation: 'quince (15)',
    icon: '1️⃣5️⃣',
    category: 'numbers',
    phonetics: 'fif-tiin',
    distractors: ['fiften', 'fiveteen', 'fiveten']
  },
  {
    id: 'w17',
    word: 'twenty',
    translation: 'veinte (20)',
    icon: '2️⃣0️⃣',
    category: 'numbers',
    phonetics: 'tüen-ti',
    distractors: ['tuenti', 'twenti', 'twentyy']
  },
  {
    id: 'w18',
    word: 'eighteen',
    translation: 'dieciocho (18)',
    icon: '1️⃣8️⃣',
    category: 'numbers',
    phonetics: 'ei-tiin',
    distractors: ['eighten', 'eigteen', 'eitin']
  }
];

export const CATEGORY_NAMES: Record<Category, { name: string; icon: string; bg: string }> = {
  colors: { name: 'Colores (Colors)', icon: '🎨', bg: 'bg-pink-500 text-white' },
  animals: { name: 'Animales (Animals)', icon: '🦁', bg: 'bg-emerald-500 text-white' },
  family: { name: 'Familia (Family)', icon: '👨‍👩‍👧', bg: 'bg-amber-500 text-white' },
  numbers: { name: 'Números (Numbers)', icon: '🔢', bg: 'bg-indigo-500 text-white' }
};
