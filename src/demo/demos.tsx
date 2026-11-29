import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import { AnimatePresence, animate, motion, useAnimationFrame, useMotionValue } from 'motion/react'
import {
  CaretDown,
  ChatCircle,
  Copy,
  Crown,
  Gift,
  Heart,
  Keyboard,
  Lightning,
  Lock,
  PencilSimple,
  Play,
  Plus,
  SkipForward,
  Stack,
  UserPlus,
  Waveform,
  type Icon,
} from '@phosphor-icons/react'
import { ACCENT, type Accent } from '../config'
import { NumBadge } from '../ui'
import { Bars, Cursor, Key, Label, Panel, Stage, Switch, Typed, at, script, useScript } from './kit'

const pop = { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -4 }, transition: { duration: 0.3, ease: [0.23, 1, 0.32, 1] } } as const

/* ---------------------------------------------------------------- 1. Chat command → soundboard */

const CMD_STEPS = script([
  { d: 700, at: [560, 372], phase: 0 },
  { d: 850, at: [350, 112], phase: 0 },
  { d: 550, click: true, phase: 0 },
  { d: 700, at: [200, 170], phase: 1 },
  { d: 1300, click: true, phase: 1 },
  { d: 800, at: [112, 277], phase: 2 },
  { d: 600, click: true, phase: 2 },
  { d: 750, at: [270, 344], phase: 2 },
  { d: 700, click: true, phase: 2 },
  { d: 900, at: [596, 250], phase: 3 },
  { d: 900, phase: 3 },
  { d: 2800, phase: 3 },
])

const TRIGGERS: [string, Icon][] = [
  ['Gift', Gift],
  ['Follow', UserPlus],
  ['Donate', Crown],
  ['Likes', Heart],
  ['Chat', ChatCircle],
]
const MENU = ['Show alert', 'Play sound', 'OBS scene', 'Keystroke', 'Soundboard']
const CHAT_SEED = [
  { n: 'sari', c: '#ef4444', t: 'hiii kak' },
  { n: 'dimas', c: '#22c3e6', t: 'gg that round' },
  { n: 'ayu', c: '#ec4899', t: 'play more pls' },
]

export function CommandDemo() {
  const { ref, i, step, loop, reduce } = useScript(CMD_STEPS)
  const chat = i >= 2
  const menu = i === 6 || i === 7
  const action = i >= 8
  const msg = i >= 10
  const fired = i >= 11
  return (
    <Stage ref={ref} caption="Interactions · new rule" accent="blue" phase={step.phase} phases={['Pick Chat as trigger', 'Type the command', 'Add an action', 'A viewer types it']}>
      <Panel
        x={28}
        y={28}
        w={372}
        h={312}
        num="01"
        accent="blue"
        title="Wow sound"
        className={clsx('transition-colors duration-300', fired && 'border-acc-blue')}
        right={
          <span className="flex items-center gap-2">
            <AnimatePresence>
              {fired && (
                <motion.span {...pop} className="tag border-acc-blue/60 bg-acc-blue/15 text-acc-blue">
                  Fired
                </motion.span>
              )}
            </AnimatePresence>
            <Switch on />
          </span>
        }
      />
      <Label x={44} y={80}>
        Trigger
      </Label>
      {TRIGGERS.map(([name, I], k) => {
        const on = chat ? name === 'Chat' : name === 'Gift'
        return (
          <span
            key={name}
            className={clsx(
              'label-mono absolute flex items-center justify-center gap-1 border text-[9px] transition-colors duration-200',
              on ? 'border-acc-blue bg-acc-blue text-white' : 'text-muted-foreground',
            )}
            style={at(44 + k * 68, 96, 64, 28)}
          >
            <I className="size-3" weight={on ? 'fill' : 'regular'} />
            {name}
          </span>
        )
      })}
      <Label x={44} y={136}>
        {chat ? 'Command' : 'Gift'}
      </Label>
      <div className={clsx('absolute flex items-center border px-3 font-mono text-[13px] transition-colors', chat && i >= 3 && i < 6 && 'border-acc-blue')} style={at(44, 152, 340, 32)}>
        {chat ? (
          <span key={loop} className="text-acc-blue">
            <Typed text="!wow" go={i >= 4} reduce={reduce} />
            {i < 4 && <span className="text-muted-foreground">!command</span>}
          </span>
        ) : (
          <span className="flex w-full items-center justify-between text-muted-foreground">
            Any gift · from 1 coin <CaretDown className="size-3.5" />
          </span>
        )}
      </div>
      <Label x={44} y={196}>
        Actions
      </Label>
      <div className="absolute" style={at(44, 212, 340, 36)}>
        <AnimatePresence mode="wait" initial={false}>
          {action ? (
            <motion.div key="a" {...pop} className="flex h-full items-center gap-2 border border-acc-coral/50 bg-acc-coral/10 px-3 text-[12px]">
              <Waveform className="size-4 text-acc-coral" weight="bold" />
              Play soundboard
              <span className="tag ml-auto border-acc-coral/50 text-acc-coral">Vine boom</span>
            </motion.div>
          ) : (
            <motion.div key="e" {...pop} className="flex h-full items-center justify-center border border-dashed text-[11px] text-muted-foreground">
              No actions yet
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <span className={clsx('label-mono absolute flex items-center justify-center gap-1.5 border text-[9px] transition-colors', menu && 'bg-foreground/[0.08]')} style={at(44, 260, 132, 30)}>
        <Plus className="size-3" weight="bold" /> Add action
      </span>
      <AnimatePresence>
        {menu && (
          <motion.div
            className="absolute z-20 border bg-card p-1 shadow-xl"
            style={{ ...at(184, 212, 180), transformOrigin: 'left center' }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.12 } }}
            transition={{ duration: 0.18 }}
          >
            {MENU.map((m) => (
              <div key={m} className={clsx('flex h-7 items-center px-2.5 text-[12px] transition-colors', m === 'Soundboard' && i === 7 ? 'bg-acc-blue text-white' : '')}>
                {m}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <Panel x={420} y={28} w={192} h={312} title="Live chat" right={<span className="size-2 animate-pulse bg-acc-crimson" />}>
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-3 text-[12px]">
          {CHAT_SEED.map((m) => (
            <motion.p layout key={m.n} className="leading-snug">
              <span className="font-semibold" style={{ color: m.c }}>
                {m.n}
              </span>{' '}
              <span className="text-muted-foreground">{m.t}</span>
            </motion.p>
          ))}
          <AnimatePresence>
            {msg && (
              <motion.p key={`m${loop}`} {...pop} className="-mx-1.5 bg-acc-blue/15 px-1.5 py-1 leading-snug">
                <span className="font-semibold text-acc-amber">budi</span> <span className="font-mono text-acc-blue">!wow</span>
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </Panel>
      <AnimatePresence>
        {fired && (
          <motion.div {...pop} className="absolute flex items-center gap-2.5 border border-acc-coral/60 bg-background px-3 text-[12px]" style={at(420, 352, 192, 36)}>
            <Bars className="text-acc-coral" />
            <span className="label-mono text-[9px] text-muted-foreground">Playing</span>
            <span className="truncate">Vine boom</span>
          </motion.div>
        )}
      </AnimatePresence>
      <Cursor step={step} i={i} hidden={reduce} />
    </Stage>
  )
}

/* ---------------------------------------------------------------- 2. Soundboard shortcut */

const SB_STEPS = script([
  { d: 700, at: [300, 372], phase: 0 },
  { d: 850, at: [135, 97], phase: 0 },
  { d: 650, click: true, phase: 0 },
  { d: 750, at: [514, 212], phase: 1 },
  { d: 550, click: true, phase: 1 },
  { d: 420, phase: 1 },
  { d: 420, phase: 1 },
  { d: 700, phase: 1 },
  { d: 700, at: [514, 300], phase: 1 },
  { d: 650, click: true, phase: 1 },
  { d: 800, at: [600, 250], phase: 2 },
  { d: 2600, phase: 2 },
])

const PADS: { name: string; keys: string[] }[] = [
  { name: 'Airhorn', keys: [] },
  { name: 'Vine boom', keys: ['Ctrl', '⇧', '2'] },
  { name: 'Bruh', keys: ['F8'] },
  { name: 'Drum roll', keys: ['Ctrl', '⇧', '4'] },
  { name: 'Applause', keys: [] },
  { name: 'Sad violin', keys: ['F9'] },
]
const NEW_KEYS = ['Ctrl', '⇧', '1']

export function SoundboardDemo() {
  const { ref, i, step, reduce } = useScript(SB_STEPS)
  const editing = i >= 2
  const recording = i >= 4 && i < 9
  const typed = i >= 7 ? 3 : i >= 6 ? 2 : i >= 5 ? 1 : 0
  const saved = i >= 9
  const playing = i >= 11
  return (
    <Stage ref={ref} caption="Soundboard" accent="coral" phase={step.phase} phases={['Pick a sound', 'Record a shortcut', 'Press it mid-game']}>
      <Panel x={28} y={28} w={372} h={300} num="01" accent="coral" title="Default" right={<span className="label-mono text-[9px] text-muted-foreground">6 sounds</span>} />
      {PADS.map((p, k) => {
        const x = 44 + (k % 3) * 120
        const y = 80 + Math.floor(k / 3) * 94
        const first = k === 0
        const keys = first ? (saved ? NEW_KEYS : []) : p.keys
        return (
          <div
            key={p.name}
            className={clsx(
              'absolute flex flex-col justify-between overflow-hidden border p-2.5 transition-colors duration-300',
              first && editing && 'border-acc-coral',
              first && playing && 'bg-acc-coral/15',
            )}
            style={at(x, y, 108, 82)}
          >
            {first && playing && (
              <motion.span className="absolute inset-y-0 left-0 bg-acc-coral/20" initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 2.4, ease: 'linear' }} />
            )}
            <span className="relative flex items-start justify-between gap-1">
              <span className="text-[12px] font-medium leading-tight">{p.name}</span>
              {first && (
                <span className={clsx('flex size-[22px] shrink-0 items-center justify-center border transition-colors', i === 2 && 'bg-foreground/10')}>
                  <PencilSimple className="size-3" />
                </span>
              )}
            </span>
            <span className="relative flex items-center justify-between">
              <span className="flex gap-0.5">
                {keys.length ? keys.map((kk) => <Key key={kk}>{kk}</Key>) : <span className="font-mono text-[9px] text-muted-foreground">No shortcut</span>}
              </span>
              {first && playing ? <Bars className="text-acc-coral" /> : <Play className="size-3 text-muted-foreground" weight="fill" />}
            </span>
          </div>
        )
      })}
      <span className="label-mono absolute flex items-center justify-center gap-1.5 border text-[9px]" style={at(44, 276, 120, 30)}>
        <Plus className="size-3" weight="bold" /> Add sound
      </span>
      <span className="label-mono absolute flex items-center justify-center gap-1.5 border text-[9px] text-muted-foreground" style={at(172, 276, 156, 30)}>
        Browse MyInstants
      </span>

      <Panel x={416} y={28} w={196} h={300} title="Edit sound" className={clsx('transition-opacity duration-300', !editing && 'opacity-40')}>
        <Label x={15} y={52}>
          Name
        </Label>
        <div className="absolute flex items-center border px-2.5 text-[12px]" style={at(15, 68, 164, 28)}>
          {editing ? 'Airhorn' : ''}
        </div>
        <Label x={15} y={110}>
          Volume
        </Label>
        <div className="absolute h-0.5 bg-foreground/15" style={at(15, 132, 164)}>
          <div className="h-full w-3/4 bg-acc-coral" />
          <span className="absolute -top-1.5 size-3.5 border bg-foreground" style={{ left: '72%' }} />
        </div>
        <Label x={15} y={152}>
          Shortcut
        </Label>
        <div
          className={clsx('absolute flex items-center gap-1 border px-2 transition-colors', recording && 'border-acc-coral bg-acc-coral/10')}
          style={at(15, 168, 164, 32)}
        >
          <Keyboard className="mr-1 size-3.5 text-muted-foreground" />
          {(recording || saved) && typed > 0 ? (
            NEW_KEYS.slice(0, typed).map((kk) => (
              <motion.span key={kk} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                <Key>{kk}</Key>
              </motion.span>
            ))
          ) : (
            <span className="font-mono text-[10px] text-muted-foreground">{recording ? 'Press keys…' : 'None'}</span>
          )}
        </div>
        <span
          className={clsx('label-mono absolute flex items-center justify-center text-[9px] transition-colors', saved ? 'bg-acc-green text-black' : 'bg-foreground text-background')}
          style={at(15, 256, 164, 30)}
        >
          {saved ? 'Saved' : 'Save'}
        </span>
      </Panel>

      <AnimatePresence>
        {playing && (
          <motion.div
            {...pop}
            className="absolute flex items-center justify-center gap-2 border border-acc-coral/60 bg-background px-4 shadow-xl"
            style={at(186, 342, 268, 48)}
          >
            <span className="label-mono mr-1 text-[9px] text-muted-foreground">In game</span>
            {NEW_KEYS.map((kk, k) => (
              <PressKey key={kk} delay={k * 0.08}>
                {kk}
              </PressKey>
            ))}
            <Waveform className="ml-1 size-5 text-acc-coral" weight="bold" />
          </motion.div>
        )}
      </AnimatePresence>
      <Cursor step={step} i={i} hidden={reduce} />
    </Stage>
  )
}

function PressKey({ children, delay }: { children: string; delay: number }) {
  const [down, setDown] = useState(false)
  useEffect(() => {
    const a = setTimeout(() => setDown(true), 200 + delay * 1000)
    const b = setTimeout(() => setDown(false), 900)
    return () => (clearTimeout(a), clearTimeout(b))
  }, [delay])
  return (
    <Key big pressed={down}>
      {children}
    </Key>
  )
}

/* ---------------------------------------------------------------- 3. Game presets */

const PR_STEPS = script([
  { d: 900, at: [520, 340], phase: 0 },
  { d: 800, at: [250, 58], phase: 0 },
  { d: 650, click: true, phase: 0 },
  { d: 650, at: [250, 127], phase: 1 },
  { d: 550, click: true, phase: 1 },
  { d: 900, at: [560, 230], phase: 2 },
  { d: 2200, phase: 2 },
  { d: 750, at: [250, 58], phase: 0 },
  { d: 550, click: true, phase: 0 },
  { d: 550, at: [250, 97], phase: 1 },
  { d: 550, click: true, phase: 1 },
  { d: 2000, at: [520, 340], phase: 2 },
])

type RuleRow = { trig: string; accent: Accent; icon: Icon; name: string; does: string }
const PRESETS: Record<'val' | 'mc', { name: string; rules: RuleRow[] }> = {
  val: {
    name: 'Valorant',
    rules: [
      { trig: 'Rose', accent: 'pink', icon: Gift, name: 'Bonk', does: 'Play sound' },
      { trig: 'Follow', accent: 'green', icon: UserPlus, name: 'Welcome', does: 'Show alert' },
      { trig: '!flash', accent: 'blue', icon: ChatCircle, name: 'Flash me', does: 'Press F' },
      { trig: '1,000 likes', accent: 'crimson', icon: Heart, name: 'Clutch cam', does: 'OBS scene' },
    ],
  },
  mc: {
    name: 'Minecraft',
    rules: [
      { trig: 'Creeper', accent: 'pink', icon: Gift, name: 'Spawn TNT', does: 'Keystroke' },
      { trig: '!jump', accent: 'blue', icon: ChatCircle, name: 'Jump', does: 'Press Space' },
      { trig: 'Lion', accent: 'pink', icon: Gift, name: 'Boss fight', does: 'OBS scene' },
      { trig: 'Follow', accent: 'green', icon: UserPlus, name: 'New villager', does: 'Show alert' },
    ],
  },
}

export function PresetsDemo() {
  const { ref, i, step, reduce } = useScript(PR_STEPS)
  const key: 'val' | 'mc' = i >= 4 && i < 10 ? 'mc' : 'val'
  const open = i === 2 || i === 3 || i === 8 || i === 9
  const hover = i === 3 ? 'mc' : i === 9 ? 'val' : null
  const p = PRESETS[key]
  return (
    <Stage ref={ref} caption="Interactions · presets" accent="crimson" phase={step.phase} phases={['Open presets', 'Pick the game', 'Only that set fires']}>
      <div className="absolute flex items-center border bg-background px-4" style={at(28, 28, 584, 60)}>
        <Stack className="size-5 text-muted-foreground" />
        <span className="label-mono ml-2 text-[9px] text-muted-foreground">Preset</span>
      </div>
      <div className={clsx('absolute flex items-center justify-between border px-3 text-[13px] transition-colors', open && 'border-acc-crimson')} style={at(140, 42, 220, 32)}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={key} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18 }}>
            {p.name}
          </motion.span>
        </AnimatePresence>
        <span className="flex items-center gap-2 text-muted-foreground">
          <span className="font-mono text-[11px]">4</span>
          <CaretDown className="size-3.5" />
        </span>
      </div>
      <span className="label-mono absolute flex items-center gap-1.5 text-[9px] text-acc-green" style={at(374, 52)}>
        <span className="size-1.5 animate-pulse rounded-full bg-acc-green" /> Live
      </span>
      <span className="label-mono absolute flex items-center justify-center gap-1.5 border text-[9px]" style={at(468, 42, 128, 32)}>
        <Plus className="size-3" weight="bold" /> New preset
      </span>
      <AnimatePresence>
        {open && (
          <motion.div
            className="absolute z-20 border bg-card p-1 shadow-xl"
            style={{ ...at(140, 78, 220), transformOrigin: 'top' }}
            initial={{ opacity: 0, scale: 0.97, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            transition={{ duration: 0.18 }}
          >
            {(
              [
                ['val', 'Valorant', '4'],
                ['mc', 'Minecraft', '4'],
                ['x', 'Just chatting', '3'],
              ] as const
            ).map(([id, name, n]) => (
              <div
                key={id}
                className={clsx('flex h-[30px] items-center gap-2 px-2.5 text-[12px] transition-colors', hover === id ? 'bg-acc-crimson text-white' : id === 'x' && 'text-muted-foreground')}
              >
                {name}
                {id === 'x' && (
                  <span className="label-mono inline-flex items-center gap-1 border border-acc-amber/50 bg-acc-amber/10 px-1 py-0.5 text-[8px] leading-none text-acc-amber">
                    <Crown className="size-2" weight="fill" />
                    Pro
                  </span>
                )}
                <span className="ml-auto font-mono text-[10px] opacity-70">{id === 'x' ? <Lock className="size-3" /> : n}</span>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <Panel x={28} y={104} w={584} h={268} num="02" accent="crimson" title="Interactions" right={<span className="label-mono text-[9px] text-muted-foreground">{p.name} · 4 of 4 on</span>}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.ul key={key} className="divide-y" initial="h" animate="s" exit="x">
            {p.rules.map((r, k) => {
              const I = r.icon
              return (
                <motion.li
                  key={r.name}
                  className="flex h-[52px] items-center gap-3 px-4"
                  variants={{
                    h: { opacity: 0, x: 18 },
                    s: { opacity: 1, x: 0, transition: { delay: k * 0.06, duration: 0.35, ease: [0.23, 1, 0.32, 1] } },
                    x: { opacity: 0, x: -12, transition: { duration: 0.15 } },
                  }}
                >
                  <NumBadge n={`0${k + 1}`} accent={r.accent} />
                  <span className={clsx('tag w-[104px] justify-center gap-1', ACCENT[r.accent].border, ACCENT[r.accent].text)}>
                    <I className="size-3" weight="bold" />
                    {r.trig}
                  </span>
                  <span className="text-[13px] font-medium">{r.name}</span>
                  <span className="text-[12px] text-muted-foreground">→ {r.does}</span>
                  <Switch on className="ml-auto" />
                </motion.li>
              )
            })}
          </motion.ul>
        </AnimatePresence>
      </Panel>
      <Cursor step={step} i={i} hidden={reduce} />
    </Stage>
  )
}

/* ---------------------------------------------------------------- 4. Song requests */

const SONG_STEPS = script([
  { d: 1000, at: [440, 380], phase: 0 },
  { d: 1300, phase: 0 },
  { d: 1500, phase: 1 },
  { d: 800, at: [568, 74], phase: 2 },
  { d: 550, click: true, phase: 2 },
  { d: 2800, at: [440, 380], phase: 2 },
])

type Song = { t: string; a: string; by: string; hue: number }
const NOW: Song = { t: 'Neon Rain', a: 'Kirana', by: 'sari', hue: 295 }
const QUEUE: Song[] = [
  { t: 'Lost Signal', a: 'Mira Vale', by: 'dimas', hue: 200 },
  { t: 'Senja di Kota', a: 'Arka', by: 'ayu', hue: 30 },
]
const REQUEST: Song = { t: 'Paper Moon', a: 'Juno Sky', by: 'rina', hue: 140 }

function Art({ hue, size }: { hue: number; size: number }) {
  return <span className="shrink-0" style={{ width: size, height: size, background: `linear-gradient(135deg, oklch(0.7 0.18 ${hue}), oklch(0.35 0.12 ${hue + 40}))` }} />
}

export function SongsDemo() {
  const { ref, i, step, loop, reduce } = useScript(SONG_STEPS)
  const asked = i >= 1
  const added = i >= 2
  const skipped = i >= 4
  const now = skipped ? QUEUE[0] : NOW
  const queue = [...(skipped ? QUEUE.slice(1) : QUEUE), ...(added ? [REQUEST] : [])]
  return (
    <Stage ref={ref} caption="Song requests" accent="violet" phase={step.phase} phases={['Viewer types !play', 'Nugget queues it', 'Skip or reorder']}>
      <Panel x={28} y={28} w={220} h={344} title="Live chat" right={<span className="size-2 animate-pulse bg-acc-crimson" />}>
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-3 text-[12px]">
          {CHAT_SEED.map((m) => (
            <motion.p layout key={m.n} className="leading-snug">
              <span className="font-semibold" style={{ color: m.c }}>
                {m.n}
              </span>{' '}
              <span className="text-muted-foreground">{m.t}</span>
            </motion.p>
          ))}
          <AnimatePresence>
            {asked && (
              <motion.p key={`r${loop}`} {...pop} className="-mx-1.5 bg-acc-violet/15 px-1.5 py-1 leading-snug">
                <span className="font-semibold text-acc-green">rina</span> <span className="font-mono text-acc-violet">!play paper moon</span>
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </Panel>

      <Panel x={264} y={28} w={348} h={124} title="Now playing" right={<Bars className="text-acc-violet" />}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div key={now.t} className="absolute flex gap-3" style={at(16, 54, 316)} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.35 }}>
            <Art hue={now.hue} size={56} />
            <div className="min-w-0 flex-1">
              <p className="text-[14px] font-semibold leading-tight">{now.t}</p>
              <p className="text-[11px] text-muted-foreground">
                {now.a} · asked by @{now.by}
              </p>
              <div className="mt-3 h-[3px] bg-foreground/15">
                <motion.div className="h-full bg-acc-violet" initial={{ width: skipped ? '0%' : '35%' }} animate={{ width: '100%' }} transition={{ duration: 40, ease: 'linear' }} />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
        <span className={clsx('label-mono absolute flex items-center justify-center gap-1 border bg-background text-[9px] transition-colors', i === 4 && 'bg-acc-violet text-white')} style={at(276, 50, 58, 26)}>
          <SkipForward className="size-3" weight="fill" /> Skip
        </span>
      </Panel>

      <Panel x={264} y={168} w={348} h={204} num="02" accent="violet" title="Queue" right={<span className="label-mono text-[9px] text-muted-foreground">{queue.length} songs</span>}>
        <ul>
          <AnimatePresence initial={false}>
            {queue.map((s, k) => (
              <motion.li
                layout
                key={s.t}
                className={clsx('flex h-11 items-center gap-3 border-b px-4', s === REQUEST && 'bg-acc-violet/10')}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
              >
                <span className="w-4 font-mono text-[11px] text-muted-foreground">{k + 1}</span>
                <Art hue={s.hue} size={26} />
                <span className="min-w-0 flex-1 truncate text-[12px]">
                  {s.t} <span className="text-muted-foreground">· {s.a}</span>
                </span>
                {s === REQUEST && <span className="tag border-acc-violet/50 text-acc-violet">New</span>}
                <span className="font-mono text-[10px] text-muted-foreground">@{s.by}</span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </Panel>
      <Cursor step={step} i={i} hidden={reduce} />
    </Stage>
  )
}

/* ---------------------------------------------------------------- 5. Chat themes */

const TH_STEPS = script([
  { d: 900, at: [200, 372], phase: 0 },
  { d: 700, at: [246, 110], phase: 0 },
  { d: 1500, click: true, phase: 1 },
  { d: 600, at: [82, 144], phase: 1 },
  { d: 1500, click: true, phase: 1 },
  { d: 600, at: [164, 144], phase: 1 },
  { d: 1500, click: true, phase: 1 },
  { d: 600, at: [82, 212], phase: 1 },
  { d: 1500, click: true, phase: 1 },
  { d: 700, at: [262, 316], phase: 2 },
  { d: 1700, click: true, phase: 2 },
  { d: 700, at: [200, 372], phase: 2 },
])

type Theme = 'nugget' | 'hud' | 'comic' | 'arcade' | 'rpg'
const STYLES = ['nugget', 'classic', 'hud', 'comic', 'arcade', 'aura', 'cyberpunk', 'elegant', 'glass', 'rpg', 'rebel']
const MSGS = [
  { n: 'sari', c: '#ef4444', role: 'MOD', t: 'gg that was clean' },
  { n: 'kevin', c: '#a855f7', role: 'SUB', t: 'first time here!' },
  { n: 'ayu', c: '#ec4899', role: 'FAN', t: 'hi from Bandung' },
]

function ThemedMsg({ th, m }: { th: Theme; m: (typeof MSGS)[number] }) {
  if (th === 'hud')
    return (
      <div className="border border-cyan-300/60 bg-cyan-950/70 px-2.5 py-1.5 font-mono text-[11px] text-cyan-100 [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))]">
        <span className="mr-1.5 text-[9px] text-cyan-300">[{m.role}]</span>
        <span style={{ color: m.c }}>{m.n.toUpperCase()}</span> <span className="opacity-60">&gt;</span> {m.t}
      </div>
    )
  if (th === 'comic')
    return (
      <div className="relative rotate-[-1.5deg] rounded-xl border-[3px] border-black bg-white px-3 py-1.5 text-[12px] font-bold text-black shadow-[3px_3px_0_#000]">
        <span className="-mt-4 mb-0.5 block w-fit -rotate-2 border-2 border-black px-1.5 text-[10px] uppercase" style={{ background: m.c }}>
          {m.n}
        </span>
        {m.t}
      </div>
    )
  if (th === 'arcade')
    return (
      <div className="border-4 border-double border-yellow-300 bg-black px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-white">
        <span className="text-yellow-300">P{m.n.length}</span> <span style={{ color: m.c }}>{m.n}</span>
        <span className="block text-white/90">{m.t}</span>
      </div>
    )
  if (th === 'rpg')
    return (
      <div className="relative mt-2 border-2 border-[#6b4a2b] bg-[#f3e2bf] px-3 pb-1.5 pt-2.5 text-[12px] text-[#3b2615] shadow-[inset_0_0_0_2px_#d9bf8c]">
        <span className="absolute -top-2.5 left-2 border-2 border-[#6b4a2b] bg-[#3b2615] px-1.5 text-[10px] font-semibold" style={{ color: m.c }}>
          {m.n}
        </span>
        <span className="italic">“{m.t}”</span>
      </div>
    )
  return (
    <div className="flex items-start gap-2 border-l-2 border-acc-amber bg-black/60 px-2.5 py-1.5 text-[12px]">
      <span className="font-semibold" style={{ color: m.c }}>
        {m.n}
      </span>
      <span className="text-white/85">{m.t}</span>
    </div>
  )
}

export function ThemesDemo() {
  const { ref, i, step, reduce } = useScript(TH_STEPS)
  const th: Theme = i >= 8 ? 'rpg' : i >= 6 ? 'arcade' : i >= 4 ? 'comic' : i >= 2 ? 'hud' : 'nugget'
  const copied = i === 10
  return (
    <Stage ref={ref} caption="Chat overlay · style" accent="pink" phase={step.phase} phases={['Pick a theme', 'Preview it live', 'Copy the OBS link']}>
      <Panel x={28} y={28} w={268} h={344} num="01" accent="pink" title="Chat overlay" />
      <Label x={44} y={80}>
        Style · 11 looks
      </Label>
      {STYLES.map((s, k) => (
        <span
          key={s}
          className={clsx(
            'label-mono absolute flex items-center justify-center border text-[8.5px] transition-colors duration-200',
            s === th ? 'border-acc-pink bg-acc-pink text-white' : 'text-muted-foreground',
          )}
          style={at(44 + (k % 3) * 82, 96 + Math.floor(k / 3) * 34, 76, 28)}
        >
          {s}
        </span>
      ))}
      <Label x={44} y={240}>
        Names
      </Label>
      <div className="absolute flex gap-1" style={at(44, 256)}>
        {['#f5b301', '#ef4444', '#a855f7', '#ec4899', '#22c3e6', '#84cc16'].map((c) => (
          <span key={c} className="size-4" style={{ background: c }} />
        ))}
        <span className="label-mono ml-1.5 self-center text-[8.5px] text-muted-foreground">By role</span>
      </div>
      <div className="absolute flex items-center border px-2.5 font-mono text-[10px] text-muted-foreground" style={at(44, 300, 196, 32)}>
        127.0.0.1:3939/overlay/chat
      </div>
      <span className={clsx('absolute flex items-center justify-center border transition-colors', copied && 'border-acc-green bg-acc-green text-black')} style={at(244, 300, 36, 32)}>
        <Copy className="size-4" />
      </span>
      <AnimatePresence>
        {copied && (
          <motion.span {...pop} className="tag absolute border-acc-green/60 bg-background text-acc-green" style={at(196, 340)}>
            Copied
          </motion.span>
        )}
      </AnimatePresence>

      <div className="absolute overflow-hidden border" style={at(312, 28, 300, 344)}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,oklch(0.45_0.12_250),oklch(0.18_0.04_270)_70%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(to_top,oklch(0.25_0.06_150),transparent)]" />
        <span className="label-mono absolute left-3 top-3 border border-white/20 bg-black/40 px-1.5 py-1 text-[8.5px] text-white/80">OBS preview</span>
        <div className="absolute inset-x-4 bottom-4 flex flex-col gap-3">
          {MSGS.map((m, k) => (
            <AnimatePresence key={m.n} mode="popLayout" initial={false}>
              <motion.div
                key={th}
                initial={{ opacity: 0, scale: 0.92, x: -10 }}
                animate={{ opacity: 1, scale: 1, x: 0, transition: { delay: k * 0.06, type: 'spring', duration: 0.4, bounce: 0.25 } }}
                exit={{ opacity: 0, transition: { duration: 0.1 } }}
                style={{ transformOrigin: 'left center' }}
              >
                <ThemedMsg th={th} m={m} />
              </motion.div>
            </AnimatePresence>
          ))}
        </div>
      </div>
      <Cursor step={step} i={i} hidden={reduce} />
    </Stage>
  )
}

/* ---------------------------------------------------------------- 6. Gift ticker */

const TK_STEPS = script([
  { d: 900, at: [420, 380], phase: 0 },
  { d: 800, at: [218, 97], phase: 0 },
  { d: 250, down: true, phase: 0 },
  { d: 900, at: [384, 97], down: true, phase: 0 },
  { d: 900, phase: 1 },
  { d: 700, at: [226, 140], phase: 1 },
  { d: 900, click: true, phase: 1 },
  { d: 700, at: [168, 184], phase: 1 },
  { d: 900, click: true, phase: 1 },
  { d: 2600, at: [520, 230], phase: 2 },
])

const SWATCHES = ['#f5a30c', '#ec4899', '#22c3e6', '#84cc16', '#ffffff']
const GIFTERS = [
  ['budi', '4,200'],
  ['sari', '1,050'],
  ['dimas', '820'],
  ['ayu', '515'],
  ['rina', '300'],
  ['kevin', '120'],
] as const
const thumbX = (v: number) => 150 + ((v - 20) / 380) * 370

export function TickerDemo() {
  const { ref, i, step, reduce } = useScript(TK_STEPS)
  const speed = i >= 3 ? 260 : 90
  const rank = i >= 6 ? SWATCHES[2] : SWATCHES[0]
  const avatars = i >= 8
  return (
    <Stage ref={ref} caption="Gift leaderboard · ticker" accent="amber" phase={step.phase} phases={['Drag the speed', 'Pick colours', 'OBS updates live']}>
      <Panel x={28} y={28} w={584} h={204} num="03" accent="amber" title="Gift ticker" />
      <Label x={44} y={92}>
        Speed
      </Label>
      <div className="absolute h-0.5 bg-foreground/15" style={at(150, 96, 370)}>
        <motion.div className="h-full bg-acc-amber" initial={false} animate={{ width: thumbX(speed) - 150 }} transition={{ duration: 0.75, ease: [0.65, 0, 0.35, 1] }} />
      </div>
      <motion.span
        className={clsx('absolute h-5 w-3 border bg-foreground transition-shadow', step.down && 'shadow-[0_0_0_4px] shadow-acc-amber/40')}
        style={{ top: 87, left: 0 }}
        initial={false}
        animate={{ x: thumbX(speed) - 6 }}
        transition={{ duration: 0.75, ease: [0.65, 0, 0.35, 1] }}
      />
      <span className="absolute font-mono text-[11px] tabular-nums" style={at(536, 89)}>
        <SpeedReadout to={speed} /> px/s
      </span>
      <Label x={44} y={135}>
        Rank colour
      </Label>
      {SWATCHES.map((c, k) => (
        <span key={c} className={clsx('absolute size-6 border-2 transition-colors', rank === c ? 'border-foreground' : 'border-transparent')} style={{ ...at(150 + k * 32, 128), background: c }} />
      ))}
      <Label x={44} y={179}>
        Avatars
      </Label>
      <Switch on={avatars} style={at(150, 174)} className="absolute" />

      <div className="absolute overflow-hidden border" style={at(28, 248, 584, 124)}>
        <div className="absolute inset-0 bg-[linear-gradient(120deg,oklch(0.32_0.08_30),oklch(0.2_0.05_280))]" />
        <span className="label-mono absolute left-3 top-3 border border-white/20 bg-black/40 px-1.5 py-1 text-[8.5px] text-white/80">OBS preview</span>
        <div className="absolute inset-x-0 bottom-5 flex h-12 items-center bg-[#0c0e13]/80">
          <span className="z-10 flex h-full shrink-0 items-center bg-acc-amber px-3 font-display text-[13px] font-bold text-black">TOP GIFTERS</span>
          <Marquee speed={reduce ? 0 : speed}>
            {GIFTERS.map(([n, c], k) => (
              <span key={n} className="flex items-center gap-2 whitespace-nowrap px-4 text-[15px] font-semibold text-white">
                <span className="transition-colors duration-300" style={{ color: rank }}>
                  {k + 1}.
                </span>
                <AnimatePresence initial={false}>
                  {avatars && (
                    <motion.span
                      className="size-6 shrink-0 rounded-full"
                      style={{ background: `linear-gradient(135deg, oklch(0.75 0.15 ${k * 55}), oklch(0.45 0.12 ${k * 55 + 40}))` }}
                      initial={{ width: 0, opacity: 0 }}
                      animate={{ width: 24, opacity: 1 }}
                      exit={{ width: 0, opacity: 0 }}
                    />
                  )}
                </AnimatePresence>
                {n} <span className="font-normal text-white/60">({c} Coins)</span>
                <span className="pl-4 text-white/30">|</span>
              </span>
            ))}
          </Marquee>
        </div>
      </div>
      <Cursor step={step} i={i} hidden={reduce} />
    </Stage>
  )
}

function SpeedReadout({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const from = useRef(to)
  useEffect(() => {
    const c = animate(from.current, to, {
      duration: 0.75,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => {
        from.current = v
        if (ref.current) ref.current.textContent = String(Math.round(v))
      },
    })
    return () => c.stop()
  }, [to])
  return <span ref={ref}>{to}</span>
}

/** Endless sideways scroll at `speed` px/s; the speed eases when it changes, like the real ticker re-reading its settings. */
function Marquee({ speed, children }: { speed: number; children: React.ReactNode }) {
  const x = useMotionValue(0)
  const v = useMotionValue(speed)
  const strip = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const c = animate(v, speed, { duration: 0.75, ease: [0.65, 0, 0.35, 1] })
    return () => c.stop()
  }, [speed, v])
  useAnimationFrame((_, dt) => {
    const half = (strip.current?.scrollWidth ?? 0) / 2
    if (!half) return
    let next = x.get() - (v.get() * dt) / 1000
    if (next <= -half) next += half
    x.set(next)
  })
  return (
    <div className="relative h-full min-w-0 flex-1 overflow-hidden">
      <motion.div ref={strip} className="absolute left-0 top-0 flex h-full items-center" style={{ x }}>
        <div className="flex h-full items-center">{children}</div>
        <div className="flex h-full items-center">{children}</div>
      </motion.div>
    </div>
  )
}

/* ---------------------------------------------------------------- registry */

export const DEMOS: { id: string; label: string; accent: Accent; icon: Icon; title: string; body: string; Demo: () => React.ReactElement }[] = [
  {
    id: 'commands',
    label: 'Chat commands',
    accent: 'blue',
    icon: Lightning,
    title: 'Let chat press the buttons',
    body: 'Make a rule for !wow, !jump or any word you like. When a viewer types it, Nugget plays a sound, shows an alert, switches an OBS scene or presses a key.',
    Demo: CommandDemo,
  },
  {
    id: 'soundboard',
    label: 'Soundboard',
    accent: 'coral',
    icon: Waveform,
    title: 'Every sound on a shortcut',
    body: 'Upload sounds or grab them from MyInstants, give each one a key combo, and fire them mid-game. Interactions can play them too.',
    Demo: SoundboardDemo,
  },
  {
    id: 'presets',
    label: 'Game presets',
    accent: 'crimson',
    icon: Stack,
    title: 'One preset per game',
    body: 'Keep a set of interactions for each game and switch in one click when you change games. Only the selected preset fires.',
    Demo: PresetsDemo,
  },
  {
    id: 'songs',
    label: 'Song requests',
    accent: 'violet',
    icon: Play,
    title: 'Chat picks the music',
    body: 'Viewers type !play and a song name. Nugget finds it on YouTube Music, queues it and plays it from the app, with a now-playing card for OBS.',
    Demo: SongsDemo,
  },
  {
    id: 'themes',
    label: 'Chat themes',
    accent: 'pink',
    icon: ChatCircle,
    title: 'Eleven ways to show chat',
    body: 'From clean and square to comic, arcade and RPG. Names can take each viewer’s role colour, and the preview changes as you click.',
    Demo: ThemesDemo,
  },
  {
    id: 'ticker',
    label: 'Gift ticker',
    accent: 'amber',
    icon: Crown,
    title: 'Top gifters on a running line',
    body: 'A scrolling strip of your top gifters for the bottom of the stream. Set the speed, colours and avatars, and OBS follows along.',
    Demo: TickerDemo,
  },
]
