export interface Track {
  id: string;
  title: string;
  artist: string;
  url: string;
  duration: string;
  cover: string;
}

export type Point = { x: number; y: number };
export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

export const TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Pulse',
    artist: 'AI Synthwave',
    url: 'https://cdn.pixabay.com/audio/2022/02/22/audio_d0c6ff1ecd.mp3', // Placeholder royalty free
    duration: '2:14',
    cover: 'https://picsum.photos/seed/neon1/400/400'
  },
  {
    id: '2',
    title: 'Cyber Drift',
    artist: 'AI Electrolize',
    url: 'https://cdn.pixabay.com/audio/2022/03/10/audio_c8c8a7351b.mp3',
    duration: '3:05',
    cover: 'https://picsum.photos/seed/cyber/400/400'
  },
  {
    id: '3',
    title: 'Digital Horizon',
    artist: 'AI Ambient',
    url: 'https://cdn.pixabay.com/audio/2024/05/22/audio_ef0089e97c.mp3',
    duration: '1:58',
    cover: 'https://picsum.photos/seed/horizon/400/400'
  }
];
