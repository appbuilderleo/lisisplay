import {
  Briefcase,
  Check,
  HandMetal,
  PartyPopper,
  Play,
  RefreshCw,
  Shuffle,
  Zap,
} from 'lucide-react';
import { ALL_ZOE_DECK_ID, ZOE_DECKS } from '../../data/decks';
import { sound } from '../../lib/audio';

interface ZoeSetupProps {
  deckId: string;
  onSelectDeck: (deckId: string) => void;
  onStart: () => void;
}

const DECK_ICONS: Record<string, typeof PartyPopper> = {
  'amigos-festas': PartyPopper,
  'trabalho-escola': Briefcase,
  'situacoes-improvaveis': Zap,
};

export function ZoeSetup({ deckId, onSelectDeck, onStart }: ZoeSetupProps) {
  const totalQuestions = ZOE_DECKS.reduce((sum, d) => sum + d.questions.length, 0);

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-68px)] w-full max-w-[440px] flex-col justify-between px-4 pb-36 pt-3">
      <div className="space-y-5">
        {/* Game Identity Hero Banner (Electric Social Arcade) */}
        <section className="relative overflow-hidden rounded-[2rem] bg-[#171C25] shadow-xl">
          <div className="relative h-44 w-full">
            <img
              src="/game-zoe.jpg"
              alt="Zoe — Quem na Roda?"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171C25] via-[#171C25]/55 to-transparent" />

            <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#070B14]/85 px-2.5 py-1 font-display text-[10px] font-extrabold uppercase tracking-wider text-[#00FFA3] backdrop-blur-md">
                <HandMetal className="h-3.5 w-3.5" />
                Votação Rápida
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#070B14]/85 px-2.5 py-1 font-display text-[10px] font-extrabold uppercase tracking-wider text-[#FF6B35] backdrop-blur-md">
                {totalQuestions} Cartas
              </span>
            </div>

            <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
              <div>
                <span className="font-display block text-[10px] font-extrabold uppercase tracking-widest text-[#00FFA3]">
                  Modo Passe &amp; Jogue
                </span>
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#F8FAFC]">
                  Zoe · Quem na Roda?
                </h2>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1B2029]/90 text-[#00FFA3] shadow-md">
                <HandMetal className="h-5 w-5" />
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
              Apenas 1 Celular na Roda
            </p>
            <p className="mt-0.5 text-xs leading-snug text-[#94A3B8]">
              Lê a frase em voz alta, dispara a contagem 3-2-1 e apontem todos ao mesmo tempo para
              quem melhor combina!
            </p>
          </div>
        </div>

        {/* Deck Selector */}
        <section className="rounded-2xl bg-[#171C25] p-3.5 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-display text-xs font-extrabold text-[#F8FAFC]">
              Escolhe o Baralho Temático
            </span>
            <span className="font-display text-[10px] font-extrabold uppercase text-[#00F5D4]">
              Sem Repetição
            </span>
          </div>

          <div className="space-y-2">
            {ZOE_DECKS.map((deck) => {
              const selected = deckId === deck.id;
              const Icon = DECK_ICONS[deck.id] ?? PartyPopper;
              return (
                <button
                  key={deck.id}
                  type="button"
                  onClick={() => {
                    sound.tap();
                    onSelectDeck(deck.id);
                  }}
                  className={`w-full rounded-2xl p-3.5 text-left transition active:scale-[0.99] ${
                    selected
                      ? 'bg-[#31353F] ring-1 ring-[#00F5D4]/60'
                      : 'bg-[#1B2029] hover:bg-[#262A34]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-start gap-3">
                      <span
                        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                          selected
                            ? 'bg-[#00F5D4] text-[#070B14]'
                            : 'bg-[#070B14] text-[#19D8F2]'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-sm font-extrabold text-[#F8FAFC]">
                            {deck.name}
                          </h3>
                          <span className="rounded-full bg-[#070B14] px-2 py-0.5 text-[10px] font-bold text-[#19D8F2]">
                            {deck.questions.length} cartas
                          </span>
                        </div>
                        <p className="mt-0.5 text-[11px] text-[#B9CAC4]">{deck.subtitle}</p>
                      </div>
                    </div>
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                        selected
                          ? 'bg-[#00F5D4] text-[#070B14]'
                          : 'border border-white/15 bg-[#070B14]'
                      }`}
                    >
                      {selected && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                    </span>
                  </div>
                </button>
              );
            })}

            {/* Todos Misturados */}
            <button
              type="button"
              onClick={() => {
                sound.tap();
                onSelectDeck(ALL_ZOE_DECK_ID);
              }}
              className={`w-full rounded-2xl p-3.5 text-left transition active:scale-[0.99] ${
                deckId === ALL_ZOE_DECK_ID
                  ? 'bg-[#31353F] ring-1 ring-[#00F5D4]/60'
                  : 'bg-[#1B2029] hover:bg-[#262A34]'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      deckId === ALL_ZOE_DECK_ID
                        ? 'bg-[#00F5D4] text-[#070B14]'
                        : 'bg-[#070B14] text-[#FF6B35]'
                    }`}
                  >
                    <Shuffle className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-sm font-extrabold text-[#F8FAFC]">
                        Todos os Temas
                      </h3>
                      <span className="rounded-full bg-[#070B14] px-2 py-0.5 text-[10px] font-bold text-[#FF6B35]">
                        {totalQuestions} cartas
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-[#B9CAC4]">
                      Mistura completa para sessões longas sem pausa
                    </p>
                  </div>
                </div>
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                    deckId === ALL_ZOE_DECK_ID
                      ? 'bg-[#00F5D4] text-[#070B14]'
                      : 'border border-white/15 bg-[#070B14]'
                  }`}
                >
                  {deckId === ALL_ZOE_DECK_ID && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                </span>
              </div>
            </button>
          </div>
        </section>
      </div>

      {/* Fixed Bottom Pill CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-[#070B14] via-[#070B14]/95 to-transparent px-4 pt-4 pb-safe">
        <div className="mx-auto max-w-[440px]">
          <button
            type="button"
            onClick={() => {
              sound.unlock();
              sound.go();
              onStart();
            }}
            className="flex min-h-[56px] w-full items-center justify-center gap-2 rounded-full bg-[#00F5D4] px-6 font-display text-base font-extrabold text-[#070B14] shadow-[0_8px_28px_-4px_rgba(0,245,212,0.42)] transition active:scale-[0.98]"
          >
            <Play className="h-5 w-5 fill-current" />
            <span>Começar Zoe</span>
          </button>
          <p className="mt-2 text-center font-display text-[10px] font-extrabold uppercase tracking-widest text-[#94A3B8]">
            Ninguém pode apontar atrasado!
          </p>
        </div>
      </div>
    </div>
  );
}
