export interface DesignConcept {
  title: string;
  description: string;
  date: string;
}

export interface PosterData {
  headline: string;
  subtext: string;
  visualElement: 'circle' | 'square' | 'triangle';
}

export enum Section {
  HERO = 'hero',
  FEATURES = 'features',
  SHOWCASE = 'showcase',
  ABOUT = 'about',
}