import {
  Check,
  Flame,
  Layers,
  MessageCircle,
  Play,
  RefreshCw,
  Shuffle,
  Sparkles,
  Timer,
  User,
} from 'lucide-react';
import { ALL_UNIQUE_WORDS_COUNT, MIXED_WORD_DECK_ID, WORD_DECKS } from '../../data/decks';
import { KiyumiMode } from '../../types';
import { sound } from '../../lib/audio';

interface KiyumiSetupProps {
  mode: KiyumiMode;
  deckId: string;
  roundCount: number;
  totalPoints: number;
  bestScore: number;
  onSelectMode: (mode: KiyumiMode) => void;
  onSelectDeck: (deckId: string) => void;
  onStart: () => void;
}

export function KiyumiSetup({
  mode,
  deckId,
  roundCount,
  totalPoints,
  bestScore,
  onSelectMode,
  onSelectDeck,
  onStart,
}: KiyumiSetupProps) {
  return (
    <div className="mx-auto flex min-h-[calc(100dvh-68px)] w-full max-w-[440px] flex-col justify-between px-4 pb-36 pt-3">
      <div className="space-y-5">
        {/* Game Identity Hero Banner (Electric Social Arcade) */}
        <section className="relative overflow-hidden rounded-[2rem] bg-[#171C25] shadow-xl">
          <div className="relative h-44 w-full">
            <img
              src="/game-kiyumi.jpg"
              alt="Kiyumi — Mímica & Descreve"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171C25] via-[#171C25]/55 to-transparent" />

            <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#070B14]/85 px-2.5 py-1 font-display text-[10px] font-extrabold uppercase tracking-wider text-[#F8FAFC] backdrop-blur-md">
                <Flame className="h-3.5 w-3.5 text-[#FF6B35]" />
                Mímica &amp; Voz
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#070B14]/85 px-2.5 py-1 font-display text-[10px] font-extrabold uppercase tracking-wider text-[#19D8F2] backdrop-blur-md">
                <Timer className="h-3 w-3" />
                30s · Reinicia
              </span>
            </div>

            <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
              <div>
                <span className="font-display block text-[10px] font-extrabold uppercase tracking-widest text-[#00FFA3]">
                  Modo Passe &amp; Jogue
                </span>
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#F8FAFC]">
                  Kiyumi
                </h2>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1B2029]/90 text-[#FF6B35] shadow-md">
                <Sparkles className="h-5 w-5" />
              </div>
            </div>
          </div>
        </section>

        {/* Apenas 1 Celular na Roda Callout */}
        <div className="flex items-start gap-3 rounded-2xl bg-[#1B2029] p-3.5 shadow-sm">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#00F5D4]/15 text-[#00F5D4]">
            <RefreshCw className="h-4 w-4" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-display text-xs font-extrabold text-[#F8FAFC]">
              Apenas 1 Celular · Ritmo 30s
            </p>
            <p className="mt-0.5 text-xs leading-snug text-[#94A3B8]">
              <strong className="text-[#00F5D4]">Acertou:</strong> +1 ponto e reinicia os 30s!{' '}
              <strong className="text-[#FF6B35]">Passou:</strong> tempo continua (0 acertos = -1
              pt).
            </p>
          </div>
        </div>

        {/* Session stats pill if played before */}
        {roundCount > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#171C25] px-4 py-2.5 text-xs shadow-sm">
            <span className="font-semibold text-[#B9CAC4]">
              Rondas: <strong className="text-[#19D8F2]">{roundCount}</strong>
            </span>
            <span className="font-semibold text-[#B9CAC4]">
              Total:{' '}
              <strong className={totalPoints < 0 ? 'text-[#FF6B35]' : 'text-[#00F5D4]'}>
                {totalPoints > 0 ? `+${totalPoints}` : totalPoints} pts
              </strong>
            </span>
            <span className="font-semibold text-[#B9CAC4]">
              Recorde: <strong className="text-[#00FFA3]">{bestScore}</strong>
            </span>
          </div>
        )}

        {/* Mode Selector (Surface Shift Container) */}
        <section className="rounded-2xl bg-[#171C25] p-3.5 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-display text-xs font-extrabold text-[#F8FAFC]">
              1. Estilo da Ronda
            </span>
            <span className="rounded-full bg-[#FF6B35]/15 px-2.5 py-0.5 font-display text-[10px] font-extrabold uppercase text-[#FF6B35]">
              Vertical
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                sound.tap();
                onSelectMode('mimica');
              }}
              className={`flex flex-col items-start rounded-2xl p-3.5 text-left transition active:scale-[0.98] ${
                mode === 'mimica'
                  ? 'bg-[#31353F] ring-1 ring-[#00F5D4]/60'
                  : 'bg-[#1B2029] hover:bg-[#262A34]'
              }`}
            >
              <div className="flex w-full items-center justify-between">
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                    mode === 'mimica'
                      ? 'bg-[#00F5D4] text-[#070B14]'
                      : 'bg-[#070B14] text-[#19D8F2]'
                  }`}
                >
                  <User className="h-4 w-4" />
                </span>
                {mode === 'mimica' && <Check className="h-4 w-4 text-[#00F5D4]" />}
              </div>
              <h3 className="font-display mt-2.5 text-sm font-extrabold text-[#F8FAFC]">
                Mímica / Palco
              </h3>
              <p className="mt-1 text-[11px] leading-snug text-[#94A3B8]">
                1 jogador vê em segredo e atua com gestos.
              </p>
            </button>

            <button
              type="button"
              onClick={() => {
                sound.tap();
                onSelectMode('descreve');
              }}
              className={`flex flex-col items-start rounded-2xl p-3.5 text-left transition active:scale-[0.98] ${
                mode === 'descreve'
                  ? 'bg-[#31353F] ring-1 ring-[#00F5D4]/60'
                  : 'bg-[#1B2029] hover:bg-[#262A34]'
              }`}
            >
              <div className="flex w-full items-center justify-between">
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                    mode === 'descreve'
                      ? 'bg-[#00F5D4] text-[#070B14]'
                      : 'bg-[#070B14] text-[#FF6B35]'
                  }`}
                >
                  <MessageCircle className="h-4 w-4" />
                </span>
                {mode === 'descreve' && <Check className="h-4 w-4 text-[#00F5D4]" />}
              </div>
              <h3 className="font-display mt-2.5 text-sm font-extrabold text-[#F8FAFC]">
                Modo Descreve
              </h3>
              <p className="mt-1 text-[11px] leading-snug text-[#94A3B8]">
                Lê apenas a descrição da carta para os outros adivinharem.
              </p>
            </button>
          </div>
        </section>

        {/* Cultural Deck Selector */}
        <section className="rounded-2xl bg-[#171C25] p-3.5 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-[#00F5D4]" />
              <span className="font-display text-xs font-extrabold text-[#F8FAFC]">
                2. Categoria de Palavras
              </span>
            </div>
            <span className="font-display text-[10px] font-extrabold uppercase text-[#19D8F2]">
              {ALL_UNIQUE_WORDS_COUNT} Palavras
            </span>
          </div>

          {/* Featured Category: Todas as Palavras (Sem Filtro) */}
          <button
            type="button"
            onClick={() => {
              sound.tap();
              onSelectDeck(MIXED_WORD_DECK_ID);
            }}
            className={`mb-2.5 flex w-full items-center justify-between gap-3 rounded-2xl p-3.5 text-left transition active:scale-[0.99] ${
              deckId === MIXED_WORD_DECK_ID
                ? 'bg-[#31353F] ring-2 ring-[#00F5D4] shadow-[0_0_20px_rgba(0,245,212,0.16)]'
                : 'bg-[#1B2029] hover:bg-[#262A34]'
            }`}
          >
            <div className="flex min-w-0 items-center gap-3">
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                  deckId === MIXED_WORD_DECK_ID
                    ? 'bg-[#00F5D4] text-[#070B14]'
                    : 'bg-[#070B14] text-[#FF6B35]'
                }`}
              >
                <Shuffle className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-display text-sm font-extrabold text-[#F8FAFC]">
                    Todas as Palavras
                  </h4>
                  <span className="rounded-full bg-[#FF6B35]/20 px-2 py-0.5 font-display text-[10px] font-extrabold text-[#FF6B35]">
                    Sem Filtro · {ALL_UNIQUE_WORDS_COUNT}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] text-[#B9CAC4]">
                  Joga com todas as categorias misturadas sem repetição!
                </p>
              </div>
            </div>
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                deckId === MIXED_WORD_DECK_ID
                  ? 'bg-[#00F5D4] text-[#070B14]'
                  : 'border border-white/15 bg-[#070B14]'
              }`}
            >
              {deckId === MIXED_WORD_DECK_ID && <Check className="h-3.5 w-3.5 stroke-[3]" />}
            </span>
          </button>

          {/* 6 Organized Categories Grid */}
          <div className="grid grid-cols-2 gap-2">
            {WORD_DECKS.map((deck) => {
              const selected = deckId === deck.id;
              return (
                <button
                  key={deck.id}
                  type="button"
                  onClick={() => {
                    sound.tap();
                    onSelectDeck(deck.id);
                  }}
                  className={`flex min-h-[64px] flex-col justify-between rounded-2xl p-3 text-left transition active:scale-[0.98] ${
                    selected
                      ? 'bg-[#31353F] text-[#00F5D4] ring-1 ring-[#00F5D4]/65'
                      : 'bg-[#1B2029] text-[#F8FAFC] hover:bg-[#262A34]'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-1">
                    <h4 className="font-display truncate text-xs font-extrabold">{deck.name}</h4>
                    <span className="shrink-0 rounded-full bg-[#070B14] px-1.5 py-0.5 text-[10px] font-bold text-[#19D8F2]">
                      {deck.words.length}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-[10px] text-[#94A3B8]">
                    {deck.words.slice(0, 2).join(' · ')}
                  </p>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Fixed Bottom Pill CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-[#070B14] via-[#070B14]/95 to-transparent px-4 pt-4 pb-safe">
        <div className="mx-auto max-w-[440px]">
          <button
            type="button"
            onClick={onStart}
            className="flex min-h-[56px] w-full items-center justify-center gap-2 rounded-full bg-[#00F5D4] px-6 font-display text-base font-extrabold text-[#070B14] shadow-[0_8px_28px_-4px_rgba(0,245,212,0.42)] transition active:scale-[0.98]"
          >
            <Play className="h-5 w-5 fill-current" />
            <span>Começar Ronda (30s)</span>
          </button>
          <p className="mt-2 text-center font-display text-[10px] font-extrabold uppercase tracking-widest text-[#94A3B8]">
            Sem repetir palavras · Baralho completo termina o jogo
          </p>
        </div>
      </div>
    </div>
  );
}
