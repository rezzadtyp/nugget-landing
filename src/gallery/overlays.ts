import type { Icon } from '@phosphor-icons/react'
import {
  ChatCircleText,
  Crown,
  Gift,
  Heart,
  Lightning,
  ListChecks,
  Microphone,
  MusicNotes,
  SpeakerHigh,
  Target,
  Trophy,
  Waveform,
  ArrowsLeftRight,
} from '@phosphor-icons/react'
import type { Accent } from '../config'
import type { Tr } from '../i18n'

export type ChatStyle =
  | 'nugget'
  | 'classic'
  | 'hud'
  | 'comic'
  | 'arcade'
  | 'aura'
  | 'cyberpunk'
  | 'elegant'
  | 'glass'
  | 'rpg'
  | 'rebel'
  | 'stardew'

export interface GalleryItem {
  id: string
  /** Preview renderer key, e.g. "chat:hud" or "gift:nugget". */
  kind: string
  title: Tr
  blurb: Tr
  tags: string[]
  accent: Accent
  icon: Icon
}

export interface GalleryCategory {
  id: string
  title: Tr
  blurb: Tr
  items: GalleryItem[]
}

const chat = (style: ChatStyle, accent: Accent, title: string, en: string, id: string): GalleryItem => ({
  id: `chat-${style}`,
  kind: `chat:${style}`,
  title: { en: title, id: title },
  blurb: { en, id },
  tags: ['chat'],
  accent,
  icon: ChatCircleText,
})

export const CATEGORIES: GalleryCategory[] = [
  {
    id: 'chat',
    title: { en: 'Chat', id: 'Chat' },
    blurb: { en: 'Twelve ways to show live chat.', id: 'Dua belas cara menampilkan chat live.' },
    items: [
      chat('nugget', 'violet', 'Nugget', "The app's own look: square corners, hairline edges, an accent on the left.", 'Tampilan khas aplikasi: sudut kotak, garis tipis, aksen di kiri.'),
      chat('classic', 'blue', 'Classic', 'Rounded translucent bubbles floating over the stream.', 'Gelembung transparan membulat yang melayang di atas stream.'),
      chat('hud', 'green', 'HUD', 'A sci-fi terminal frame with corner brackets and mono type.', 'Bingkai terminal sci-fi dengan siku sudut dan huruf mono.'),
      chat('comic', 'amber', 'Comic', 'Speech bubbles with bold black outlines and comic type.', 'Balon percakapan dengan garis hitam tebal dan huruf komik.'),
      chat('arcade', 'crimson', 'Arcade', 'Arcade cabinet plates: uppercase, bordered, loud.', 'Pelat kabinet arcade: kapital, berbingkai, ramai.'),
      chat('aura', 'coral', 'Aura', 'Soft white pills with a glow around each avatar.', 'Pil putih lembut dengan pendar di tiap avatar.'),
      chat('cyberpunk', 'blue', 'Cyberpunk', 'Hard panels with neon edges and clipped corners.', 'Panel keras dengan tepi neon dan sudut terpotong.'),
      chat('elegant', 'violet', 'Elegant', 'Airy cards with glowing avatar rings.', 'Kartu ringan dengan cincin avatar yang berpendar.'),
      chat('glass', 'green', 'Glass', 'Frosted panels that blur the stream behind them.', 'Panel buram yang mengaburkan stream di belakangnya.'),
      chat('rpg', 'amber', 'RPG', 'Parchment dialogue boxes with a nameplate.', 'Kotak dialog perkamen dengan papan nama.'),
      chat('rebel', 'crimson', 'Rebel', 'Black panels, white text, loud random name colours.', 'Panel hitam, teks putih, warna nama acak yang mencolok.'),
      chat('stardew', 'green', 'Stardew', 'A farm-game dialogue box with pixel type and hearts.', 'Kotak dialog game tani dengan huruf piksel dan hati.'),
    ],
  },
  {
    id: 'gifts',
    title: { en: 'Gifts', id: 'Gift' },
    blurb: { en: 'Gift alerts as they land.', id: 'Alert gift saat masuk.' },
    items: [
      { id: 'gift-nugget', kind: 'gift:nugget', icon: Gift, accent: 'crimson', tags: ['gifts'], title: { en: 'Nugget', id: 'Nugget' }, blurb: { en: 'Square gift cards with a hairline edge and accent bar.', id: 'Kartu gift kotak dengan garis tipis dan bar aksen.' } },
      { id: 'gift-classic', kind: 'gift:classic', icon: Gift, accent: 'pink', tags: ['gifts'], title: { en: 'Classic', id: 'Classic' }, blurb: { en: "Rounded translucent cards, the app's original gift look.", id: 'Kartu transparan membulat, tampilan gift orisinal aplikasi.' } },
    ],
  },
  {
    id: 'leaderboards',
    title: { en: 'Leaderboards', id: 'Leaderboard' },
    blurb: { en: 'Who is on top, live.', id: 'Siapa di puncak, secara live.' },
    items: [
      { id: 'likeboard', kind: 'likeboard', icon: Heart, accent: 'green', tags: ['leaderboard', 'likes'], title: { en: 'Like leaderboard', id: 'Leaderboard like' }, blurb: { en: 'Top likers ranked with a live progress bar.', id: 'Top liker berperingkat dengan bar progres live.' } },
      { id: 'giftboard', kind: 'giftboard', icon: Crown, accent: 'amber', tags: ['leaderboard', 'gifts'], title: { en: 'Gift leaderboard', id: 'Leaderboard gift' }, blurb: { en: 'Top gifters by diamonds, with crowns and stats.', id: 'Top gifter berdasar diamond, dengan mahkota dan statistik.' } },
      { id: 'ticker', kind: 'ticker', icon: Lightning, accent: 'amber', tags: ['leaderboard', 'gifts'], title: { en: 'Gift ticker', id: 'Ticker gift' }, blurb: { en: 'A scrolling strip of top gifters for the bottom edge.', id: 'Strip berjalan top gifter untuk tepi bawah layar.' } },
    ],
  },
  {
    id: 'goals',
    title: { en: 'Goals', id: 'Target' },
    blurb: { en: 'Bars your viewers fill.', id: 'Bar yang diisi penontonmu.' },
    items: [
      { id: 'likegoal', kind: 'likegoal', icon: Target, accent: 'crimson', tags: ['goal', 'likes'], title: { en: 'Like goal', id: 'Target like' }, blurb: { en: 'A big goal bar your viewers fill as the stream runs.', id: 'Bar target besar yang terisi selama stream berjalan.' } },
      { id: 'donathon', kind: 'donathon', icon: Trophy, accent: 'crimson', tags: ['goal'], title: { en: 'Donathon', id: 'Donathon' }, blurb: { en: 'A charity-style marathon goal your viewers push toward.', id: 'Target marathon ala donasi yang didorong penontonmu.' } },
    ],
  },
  {
    id: 'alerts-audio',
    title: { en: 'Alerts & audio', id: 'Alert & audio' },
    blurb: { en: 'Moments and voices on stream.', id: 'Momen dan suara di stream.' },
    items: [
      { id: 'alert', kind: 'alert', icon: Lightning, accent: 'blue', tags: ['alerts'], title: { en: 'Alert', id: 'Alert' }, blurb: { en: 'Celebrate follows, likes and gifts with a pop-in card.', id: 'Rayakan follow, like, dan gift dengan kartu yang muncul.' } },
      { id: 'mic', kind: 'mic', icon: Microphone, accent: 'coral', tags: ['audio'], title: { en: 'Mic avatar', id: 'Avatar mic' }, blurb: { en: 'A small reactive card for when you unmute to speak.', id: 'Kartu kecil reaktif saat kamu menyalakan mic.' } },
      { id: 'tts', kind: 'tts', icon: SpeakerHigh, accent: 'violet', tags: ['chat', 'audio'], title: { en: 'Text-to-speech', id: 'Text-to-speech' }, blurb: { en: 'Reads chat messages aloud with your chosen voice.', id: 'Membacakan pesan chat dengan suara pilihanmu.' } },
    ],
  },
  {
    id: 'music',
    title: { en: 'Music', id: 'Musik' },
    blurb: { en: 'What is playing, and who asked.', id: 'Apa yang diputar, dan siapa yang minta.' },
    items: [
      { id: 'song', kind: 'song', icon: MusicNotes, accent: 'violet', tags: ['music'], title: { en: 'Now playing', id: 'Sedang diputar' }, blurb: { en: 'The song chat picked, its art and who requested it.', id: 'Lagu pilihan chat, sampulnya, dan siapa yang request.' } },
      { id: 'lyrics', kind: 'lyrics', icon: Waveform, accent: 'pink', tags: ['music'], title: { en: 'Lyrics', id: 'Lirik' }, blurb: { en: 'Synced lyrics that follow the song as it plays.', id: 'Lirik tersinkron yang mengikuti lagu saat diputar.' } },
    ],
  },
  {
    id: 'gaming',
    title: { en: 'Gaming', id: 'Gaming' },
    blurb: { en: 'For the game in the corner of your stream.', id: 'Untuk game di sudut stream kamu.' },
    items: [
      { id: 'winlose', kind: 'winlose', icon: ArrowsLeftRight, accent: 'green', tags: ['gaming'], title: { en: 'Win / lose', id: 'Menang / kalah' }, blurb: { en: 'A big win or lose splash for the end of a match.', id: 'Splash menang atau kalah di akhir pertandingan.' } },
      { id: 'interactions', kind: 'interactions', icon: ListChecks, accent: 'blue', tags: ['gaming', 'commands'], title: { en: 'Interaction list', id: 'Daftar interaksi' }, blurb: { en: 'Shows which chat commands are live and ready to fire.', id: 'Menampilkan perintah chat yang aktif dan siap terpicu.' } },
    ],
  },
]

export const ALL_ITEMS: GalleryItem[] = CATEGORIES.flatMap((c) => c.items)
export const TAGS = ['chat', 'gifts', 'leaderboard', 'likes', 'goal', 'alerts', 'audio', 'music', 'gaming', 'commands']
