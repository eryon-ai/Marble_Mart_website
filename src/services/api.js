import { marbles, collections, projects, gallery } from '@/data';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const api = {
  getMarbles: async () => {
    await delay(800);
    return marbles;
  },

  getMarbleBySlug: async (slug) => {
    await delay(600);
    const item = marbles.find((m) => m.slug === slug);
    if (!item) throw new Error('Marble not found');
    return item;
  },

  getCollections: async () => {
    await delay(500);
    return collections;
  },

  getProjects: async () => {
    await delay(700);
    return projects;
  },

  getGallery: async () => {
    await delay(600);
    return gallery;
  }
};
