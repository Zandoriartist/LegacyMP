'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Keyboard, RotateCcw, Trophy, Zap } from 'lucide-react';

type TermItem = {
  term: string;
  definition: string;
};

type Coin = {
  id: string;
  label: string;
  name: string;
  theme: string;
  ring: string;
  shadow: string;
};

type Target = TermItem & {
  id: string;
  coin: Coin;
  x: number;
  y: number;
  size: number;
  speed: number;
  progress: number;
};

const TERMS: TermItem[] = [
  { term: 'DAO', definition: 'Organización que coordina decisiones con reglas y votaciones digitales.' },
  { term: 'NFT', definition: 'Token único que puede representar arte, acceso, identidad o coleccionables.' },
  { term: 'DEX', definition: 'Exchange descentralizado para intercambiar activos sin una entidad central.' },
  { term: 'DeFi', definition: 'Servicios financieros construidos con contratos inteligentes.' },
  { term: 'dApp', definition: 'Aplicación que usa blockchain o contratos inteligentes para operar.' },
  { term: 'Wallet', definition: 'Herramienta para administrar claves, firmar y mover activos digitales.' },
  { term: 'Gas', definition: 'Costo que se paga para ejecutar operaciones en una blockchain.' },
  { term: 'Token', definition: 'Activo digital emitido sobre una red blockchain.' },
  { term: 'Bridge', definition: 'Puente para mover activos o mensajes entre distintas redes.' },
  { term: 'Layer 2', definition: 'Red que ayuda a escalar una blockchain principal con menores costos.' },
  { term: 'EVM', definition: 'Entorno donde corren muchos contratos inteligentes compatibles con Ethereum.' },
  { term: 'KYC', definition: 'Proceso de verificación de identidad en servicios financieros.' },
  { term: 'AML', definition: 'Medidas para prevenir lavado de dinero y actividades ilícitas.' },
  { term: 'RWA', definition: 'Activos del mundo real representados mediante tokens.' },
  { term: 'PoS', definition: 'Mecanismo donde validadores aseguran la red mediante participación.' },
  { term: 'PoW', definition: 'Mecanismo donde mineros compiten usando poder computacional.' },
  { term: 'MEV', definition: 'Valor que puede extraerse al ordenar o incluir transacciones.' },
  { term: 'DCA', definition: 'Estrategia de compra periódica para reducir exposición a la volatilidad.' },
  { term: 'ATH', definition: 'Precio máximo histórico alcanzado por un activo.' },
  { term: 'DYOR', definition: 'Haz tu propia investigación antes de tomar decisiones.' },
  { term: 'NFA', definition: 'Aviso de que algo no debe tomarse como asesoría financiera.' },
  { term: 'ZK', definition: 'Pruebas criptográficas que permiten verificar información sin revelarla toda.' },
  { term: 'ENS', definition: 'Sistema de nombres legibles para direcciones y recursos de Ethereum.' },
  { term: 'PFP', definition: 'Imagen de perfil usada como identidad o coleccionable digital.' },
];

const LETTER_WEIGHTS: Record<string, number> = {
  e: 1,
  a: 1,
  o: 1,
  s: 1,
  n: 1,
  r: 1,
  i: 2,
  d: 2,
  l: 2,
  c: 2,
  t: 2,
  u: 2,
  m: 2,
  p: 2,
  b: 3,
  g: 3,
  v: 3,
  f: 3,
  h: 3,
  y: 3,
  q: 5,
  z: 5,
  x: 5,
  k: 5,
  w: 5,
  j: 5,
  ' ': 1,
  '0': 4,
  '1': 4,
  '2': 4,
  '3': 4,
  '4': 4,
  '5': 4,
  '6': 4,
  '7': 4,
  '8': 4,
  '9': 4,
};

const COINS: Coin[] = [
  {
    id: 'btc',
    label: 'B',
    name: 'Bitcoin',
    theme: 'from-yellow-200 via-yellow-400 to-amber-600',
    ring: 'border-amber-800',
    shadow: 'shadow-yellow-500/30',
  },
  {
    id: 'eth',
    label: '◆',
    name: 'Ethereum',
    theme: 'from-slate-100 via-violet-200 to-violet-500',
    ring: 'border-violet-950',
    shadow: 'shadow-violet-500/30',
  },
  {
    id: 'usdt',
    label: '₮',
    name: 'USDT',
    theme: 'from-emerald-200 via-emerald-400 to-green-700',
    ring: 'border-emerald-950',
    shadow: 'shadow-emerald-500/30',
  },
  {
    id: 'usdc',
    label: '$',
    name: 'USDC',
    theme: 'from-sky-200 via-sky-400 to-blue-700',
    ring: 'border-blue-950',
    shadow: 'shadow-sky-500/30',
  },
];

const INITIAL_DEFINITION = 'Escribe el término que aparece sobre una moneda para eliminarla.';

function scoreWord(word: string, combo: number) {
  const base = [...word.toLowerCase()].reduce((sum, ch) => sum + (LETTER_WEIGHTS[ch] ?? 6), 0);
  const lengthBonus = Math.max(0, word.length - 3) * 2;
  const acronymBonus = /^[A-Z0-9]{2,5}$/.test(word) ? 8 : 0;
  const spaceBonus = word.includes(' ') ? 5 : 0;
  const multiplier = 1 + Math.min(combo, 10) * 0.08;

  return Math.round((base + lengthBonus + acronymBonus + spaceBonus) * multiplier);
}

function chooseTerm(level: number, used: string[]) {
  const pool = TERMS.filter((item) => !used.includes(item.term));
  const list = pool.length ? pool : TERMS;
  const sorted = [...list].sort((a, b) => a.term.length - b.term.length);
  const maxIndex = Math.min(sorted.length, 5 + level * 2);

  return sorted[Math.floor(Math.random() * maxIndex)];
}

function createTargetId() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }

  return `target-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function makeTarget(level: number, usedTerms: string[]): Target {
  const item = chooseTerm(level, usedTerms);
  const coin = COINS[Math.floor(Math.random() * COINS.length)];

  return {
    id: createTargetId(),
    ...item,
    coin,
    x: 8 + Math.random() * 74,
    y: 16 + Math.random() * 44,
    size: 74 + Math.random() * 28,
    speed: 0.18 + level * 0.04 + Math.random() * 0.08,
    progress: 100,
  };
}

function getSavedBestScore() {
  if (typeof window === 'undefined') {
    return 0;
  }

  return Number(window.localStorage.getItem('web3-type-best') || 0);
}

function CoinTarget({ target, typed, isActive }: { target: Target; typed: string; isActive: boolean }) {
  const normalized = typed.trim().toLowerCase();
  const { term } = target;
  const matchCount = [...term].findIndex(
    (_, index) => term.slice(0, index + 1).toLowerCase() !== normalized.slice(0, index + 1)
  );
  const visibleMatch = normalized ? (matchCount === -1 ? Math.min(normalized.length, term.length) : matchCount) : 0;

  return (
    <div
      className={`absolute -translate-x-1/2 -translate-y-1/2 select-none transition-all duration-300 ease-out ${
        isActive ? 'scale-105 rotate-1' : 'scale-100 rotate-0'
      }`}
      style={{ left: `${target.x}%`, top: `${target.y}%` }}
    >
      <div className="flex animate-in zoom-in-50 flex-col items-center gap-2 duration-300">
        <div
          aria-label={`${target.coin.name} target`}
          className={`relative grid place-items-center rounded-full border-[6px] ${target.coin.ring} bg-gradient-to-br ${target.coin.theme} ${target.coin.shadow} shadow-2xl`}
          style={{ width: target.size, height: target.size, imageRendering: 'pixelated' }}
        >
          <div className="absolute inset-2 rounded-full border-4 border-white/40" />
          <div className="absolute left-3 top-5 h-2 w-2 bg-white" />
          <div className="absolute right-5 top-4 h-3 w-3 bg-white" />
          <div className="absolute bottom-5 left-1/2 h-3 w-9 -translate-x-1/2 rounded-full bg-pink-300/80" />
          <div className="text-4xl font-black text-white drop-shadow-[3px_3px_0_rgba(0,0,0,.35)]">
            {target.coin.label}
          </div>
          <div className="absolute bottom-7 left-1/2 flex -translate-x-1/2 gap-5">
            <span className="h-3 w-3 rounded-full bg-black/80" />
            <span className="h-3 w-3 rounded-full bg-black/80" />
          </div>
        </div>

        <div
          className={`rounded-xl border px-3 py-1 font-mono text-sm font-bold tracking-widest ${
            isActive ? 'border-fuchsia-300 bg-fuchsia-950/80 text-white' : 'border-white/10 bg-slate-950/70 text-slate-200'
          }`}
        >
          {[...term].map((ch, index) => (
            <span key={`${target.id}-${index}`} className={index < visibleMatch ? 'text-emerald-300' : 'text-white'}>
              {ch}
            </span>
          ))}
        </div>

        <div className="h-2 w-24 overflow-hidden rounded-full bg-white/10">
          <div className="h-full bg-white/70 transition-[width] duration-75" style={{ width: `${target.progress}%` }} />
        </div>
      </div>
    </div>
  );
}

export function Web3TypingCoinGame() {
  const [started, setStarted] = useState(false);
  const [targets, setTargets] = useState<Target[]>([]);
  const [typed, setTyped] = useState('');
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [level, setLevel] = useState(1);
  const [lives, setLives] = useState(3);
  const [best, setBest] = useState(getSavedBestScore);
  const [lastDefinition, setLastDefinition] = useState(INITIAL_DEFINITION);
  const [usedTerms, setUsedTerms] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const activeTarget = useMemo(() => {
    const value = typed.trim().toLowerCase();

    if (!value) {
      return null;
    }

    return targets.find((target) => target.term.toLowerCase().startsWith(value)) || null;
  }, [targets, typed]);

  function resetGame() {
    setScore(0);
    setCombo(0);
    setLevel(1);
    setLives(3);
    setTyped('');
    setUsedTerms([]);
    setLastDefinition(INITIAL_DEFINITION);
    setTargets([makeTarget(1, [])]);
    setStarted(true);
    setTimeout(() => inputRef.current?.focus(), 80);
  }

  useEffect(() => {
    if (!started) {
      return;
    }

    const spawn = setInterval(() => {
      setTargets((current) => {
        if (current.length >= Math.min(6, 2 + level)) {
          return current;
        }

        return [...current, makeTarget(level, usedTerms)];
      });
    }, Math.max(900, 2300 - level * 180));

    return () => clearInterval(spawn);
  }, [started, level, usedTerms]);

  useEffect(() => {
    if (!started) {
      return;
    }

    const tick = setInterval(() => {
      setTargets((current) => {
        const updated = current.map((target) => ({ ...target, progress: target.progress - target.speed }));
        const missed = updated.filter((target) => target.progress <= 0);

        if (missed.length) {
          setLives((life) => Math.max(0, life - missed.length));
          setCombo(0);
        }

        return updated.filter((target) => target.progress > 0);
      });
    }, 40);

    return () => clearInterval(tick);
  }, [started]);

  useEffect(() => {
    if (!started || lives > 0) {
      return;
    }

    setStarted(false);
    setBest((previousBest) => {
      const nextBest = Math.max(previousBest, score);
      window.localStorage.setItem('web3-type-best', String(nextBest));

      return nextBest;
    });
  }, [lives, started, score]);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { value } = event.target;
    setTyped(value);

    const completed = targets.find((target) => target.term.toLowerCase() === value.trim().toLowerCase());

    if (!completed) {
      return;
    }

    const nextCombo = combo + 1;
    const earned = scoreWord(completed.term, nextCombo);
    const nextScore = score + earned;

    setScore(nextScore);
    setCombo(nextCombo);
    setLevel(1 + Math.floor(nextScore / 180));
    setLastDefinition(`${completed.term}: ${completed.definition}`);
    setUsedTerms((items) => [...items.slice(-16), completed.term]);
    setTargets((items) => items.filter((target) => target.id !== completed.id));
    setTyped('');
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Backspace') {
      setCombo(0);
      setScore((current) => Math.max(0, current - 2));
    }

    if (event.key === 'Enter' && !started) {
      resetGame();
    }
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_center,#291345_0,#0c0714_45%,#030007_100%)] p-4 text-white">
      <div className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-6xl flex-col gap-4">
        <header className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-fuchsia-200/80">
              <Keyboard className="h-4 w-4" /> Web3 Typing Lab
            </div>
            <h1 className="mt-1 text-3xl font-black tracking-tight md:text-5xl">Type. Learn. Clear.</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge className="bg-white/10 text-white hover:bg-white/10">Score {score}</Badge>
            <Badge className="bg-white/10 text-white hover:bg-white/10">Combo x{combo}</Badge>
            <Badge className="bg-white/10 text-white hover:bg-white/10">Nivel {level}</Badge>
            <Badge className="bg-white/10 text-white hover:bg-white/10">Vidas {'❤'.repeat(lives)}</Badge>
          </div>
        </header>

        <main className="grid flex-1 gap-4 lg:grid-cols-[1fr_340px]">
          <Card className="relative min-h-[620px] overflow-hidden rounded-3xl border-white/10 bg-black/30 shadow-2xl">
            <CardContent className="h-full p-0">
              <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:32px_32px]" />
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-fuchsia-500/20 to-transparent" />

              {targets.map((target) => (
                <CoinTarget key={target.id} target={target} typed={typed} isActive={activeTarget?.id === target.id} />
              ))}

              {!started && (
                <div className="absolute inset-0 grid place-items-center bg-black/50 p-6 text-center backdrop-blur-sm">
                  <div className="max-w-xl animate-in zoom-in-95 rounded-3xl border border-white/15 bg-slate-950/90 p-8 shadow-2xl duration-300">
                    <div className="mb-3 text-sm uppercase tracking-[0.4em] text-fuchsia-200">Press Start</div>
                    <h2 className="text-5xl font-black">Web3 Coin Clear</h2>
                    <p className="mx-auto mt-4 max-w-md text-slate-300">
                      Escribe el término correcto, elimina la moneda y aprende una definición rápida antes de que se acabe su barra.
                    </p>
                    <div className="mt-6 flex justify-center gap-3">
                      <Button onClick={resetGame} className="rounded-2xl px-6 py-6 text-lg font-bold">
                        <Zap className="mr-2 h-5 w-5" /> Jugar
                      </Button>
                    </div>
                    <p className="mt-4 font-mono text-xs text-slate-400">También puedes presionar ENTER</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <aside className="flex flex-col gap-4">
            <Card className="rounded-3xl border-white/10 bg-white/10 text-white shadow-2xl backdrop-blur">
              <CardContent className="p-5">
                <label className="text-sm uppercase tracking-[0.25em] text-fuchsia-100" htmlFor="web3-typing-input">
                  Input
                </label>
                <Input
                  id="web3-typing-input"
                  ref={inputRef}
                  value={typed}
                  onChange={handleChange}
                  onKeyDown={handleKeyDown}
                  disabled={!started}
                  autoCapitalize="off"
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                  placeholder="escribe aquí..."
                  className="mt-3 h-14 rounded-2xl border-white/20 bg-black/50 font-mono text-xl text-white placeholder:text-slate-500"
                />
                <p className="mt-3 text-xs text-slate-300">
                  Sin autocorrector: el juego mide precisión real, no predicción del teclado.
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border-white/10 bg-white/10 text-white shadow-2xl backdrop-blur">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 text-sm uppercase tracking-[0.25em] text-fuchsia-100">
                  <Trophy className="h-4 w-4" /> Estadística
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-2xl bg-black/30 p-3">
                    <div className="text-slate-400">Mejor score</div>
                    <div className="text-2xl font-black">{best}</div>
                  </div>
                  <div className="rounded-2xl bg-black/30 p-3">
                    <div className="text-slate-400">Backspace</div>
                    <div className="text-2xl font-black">-2</div>
                  </div>
                  <div className="rounded-2xl bg-black/30 p-3">
                    <div className="text-slate-400">Letras comunes</div>
                    <div className="text-2xl font-black">+1</div>
                  </div>
                  <div className="rounded-2xl bg-black/30 p-3">
                    <div className="text-slate-400">Z/Q/K/W</div>
                    <div className="text-2xl font-black">+5</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border-white/10 bg-white/10 text-white shadow-2xl backdrop-blur">
              <CardContent className="p-5">
                <div className="text-sm uppercase tracking-[0.25em] text-fuchsia-100">Definición</div>
                <p className="mt-3 min-h-24 rounded-2xl bg-black/30 p-4 text-sm leading-relaxed text-slate-200">
                  {lastDefinition}
                </p>
                <Button variant="secondary" onClick={resetGame} className="mt-4 w-full rounded-2xl">
                  <RotateCcw className="mr-2 h-4 w-4" /> Reiniciar
                </Button>
              </CardContent>
            </Card>
          </aside>
        </main>
      </div>
    </div>
  );
}
