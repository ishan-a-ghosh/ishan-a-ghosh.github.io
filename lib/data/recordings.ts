export const musicBio = [
  'Outside of academics, Ishan is also an accomplished oboist, having played since 2019. In high school, he studied with Martin Hebert, former principal oboist of the Oregon Symphony, was the principal oboe of the Oregon High School All-State Orchestra from 2022 to 2024, and won first place at the 2024 Oregon State Solo Music Championships. He has also performed at masterclasses for Toyin Spellman-Diaz and Elaine Douvas.',
  'At Princeton, Ishan studies under Yousun Chung, performs with the Princeton University Orchestra, and is the president of the Opus Chamber Music Society.',
]

export type RecordingEmbed =
  | { type: 'link'; href: string; source: string }
  // The ID from a YouTube URL, e.g. https://www.youtube.com/watch?v=VIDEO_ID
  | { type: 'youtube'; videoId: string }
  // Path to an audio file, e.g. '/audio/recital.mp3' in /public
  | { type: 'audio'; src: string }

export type Recording = {
  id: string
  composer: string
  title: string
  movement?: string
  ensemble?: string
  conductor?: string
  date: string
  venue?: string
  location: string
  embed?: RecordingEmbed
  // Optional poster image; defaults to the YouTube thumbnail, or the oboe photograph.
  thumbnail?: string
}

export const recordings: Recording[] = [
  {
    id: 'barber',
    composer: 'Samuel Barber',
    title: 'Violin Concerto',
    movement: 'II. Andante · Excerpt',
    ensemble: 'Princeton University Orchestra',
    conductor: 'Michael Pratt',
    date: 'February 28, 2026',
    venue: 'Richardson Auditorium at Alexander Hall',
    location: 'Princeton, NJ',
    embed: { type: 'audio', src: '/audio/barber-violin-concerto-ii.wav' },
    thumbnail: '/images/barber-richardson.webp',
  },
  {
    id: 'poulenc',
    composer: 'Francis Poulenc',
    title: 'Trio for Oboe, Bassoon, and Piano',
    movement: 'I. Presto',
    date: 'December 5, 2025',
    venue: 'McAlpin Hall at Woolworth Music Center',
    location: 'Princeton, NJ',
    embed: { type: 'link', href: 'https://www.youtube.com/watch?v=D8rFF3dLRo4', source: 'Opus' },
  },
  {
    id: 'goossens',
    composer: 'Eugène Goossens',
    title: 'Oboe Concerto',
    date: 'April 27, 2024',
    location: 'Portland, OR',
    embed: {
      type: 'link',
      href: 'https://www.youtube.com/watch?v=86MZr79eCeY',
      source: '2024 Oregon State Solo Competition',
    },
  },
]
