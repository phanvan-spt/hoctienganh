import { Lesson, Level } from '../types';

export const CURRICULUM: Record<Level, { id: string; name: string; category: string }[]> = {
  'Pre Starters': [
    { id: 'ps-1', name: 'Hello', category: 'CƠ BẢN' },
    { id: 'ps-2', name: 'Numbers 1–10', category: 'CƠ BẢN' },
    { id: 'ps-3', name: 'Colors', category: 'CƠ BẢN' },
    { id: 'ps-4', name: 'Animals', category: 'CƠ BẢN' },
    { id: 'ps-5', name: 'Toys', category: 'CƠ BẢN' },
    { id: 'ps-6', name: 'Family', category: 'GẦN GŨI' },
    { id: 'ps-7', name: 'Body', category: 'GẦN GŨI' },
    { id: 'ps-8', name: 'School objects', category: 'GẦN GŨI' },
    { id: 'ps-9', name: 'Food', category: 'GẦN GŨI' },
    { id: 'ps-10', name: 'Clothes', category: 'GẦN GŨI' },
    { id: 'ps-11', name: 'Actions', category: 'HÀNH ĐỘNG' },
    { id: 'ps-12', name: 'Daily routine', category: 'HÀNH ĐỘNG' },
    { id: 'ps-13', name: 'My house', category: 'HÀNH ĐỘNG' },
    { id: 'ps-14', name: 'Weather', category: 'HÀNH ĐỘNG' },
    { id: 'ps-15', name: 'Simple questions', category: 'HÀNH ĐỘNG' },
  ],
  'Starters': [
    { id: 's-16', name: 'Numbers 1–20', category: 'NÂNG CAO' },
    { id: 's-17', name: 'Describing people', category: 'NÂNG CAO' },
    { id: 's-18', name: 'Places', category: 'NÂNG CAO' },
    { id: 's-19', name: 'Directions', category: 'NÂNG CAO' },
    { id: 's-20', name: 'Time', category: 'NÂNG CAO' },
    { id: 's-21', name: 'Likes / Dislikes', category: 'GIAO TIẾP' },
    { id: 's-22', name: 'Can / Can’t', category: 'GIAO TIẾP' },
    { id: 's-23', name: 'Have / Has', category: 'GIAO TIẾP' },
    { id: 's-24', name: 'There is / There are', category: 'GIAO TIẾP' },
    { id: 's-25', name: 'Prepositions', category: 'GIAO TIẾP' },
    { id: 's-26', name: 'Daily conversation', category: 'ỨNG DỤNG' },
    { id: 's-27', name: 'Shopping', category: 'ỨNG DỤNG' },
    { id: 's-28', name: 'At the park', category: 'ỨNG DỤNG' },
    { id: 's-29', name: 'At school', category: 'ỨNG DỤNG' },
    { id: 's-30', name: 'Review + Mock test', category: 'ỨNG DỤNG' },
  ]
};
