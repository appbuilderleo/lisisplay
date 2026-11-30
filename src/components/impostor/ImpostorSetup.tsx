import {
  CheckCircle2,
  Dices,
  EyeOff,
  Flame,
  Layers,
  Lightbulb,
  Play,
  RefreshCw,
  Timer,
  User,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { WORD_DECKS } from '../../data/decks';
import { ImpostorConfig } from '../../types';
import { sound } from '../../lib/audio';

export const RANDOM_IMPOSTOR_DECK_ID = 'aleatorio';

interface ImpostorSetupProps {
  config: ImpostorConfig;
  onChange: (next: ImpostorConfig) => void;
  onStart: () => void;
}

const AVATAR_TONES = [
  'bg-[#FF6B35]/20 text-[#FF6B35] ring-[#FF6B35]/40',
  'bg-[#00F5D4]/20 text-[#00F5D4] ring-[#00F5D4]/40',
  'bg-[#FF3366]/20 text-[#FF3366] ring-[#FF3366]/40',
  'bg-[#19D8F2]/20 text-[#19D8F2] ring-[#19D8F2]/40',
  'bg-[#00FFA3]/20 text-[#00FFA3] ring-[#00FFA3]/40',
  'bg-[#FACC15]/20 text-[#FACC15] ring-[#FACC15]/40',
];

function getInitials(name: string, fallbackIndex: number): string {
  const clean = name.trim();
  if (!clean) return `J${fallbackIndex + 1}`;
  const parts = clean.split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return clean.slice(0, 2).toUpperCase();
}

export function ImpostorSetup({ config, onChange, onStart }: ImpostorSetupProps) {
  const canHaveTwoImpostors = config.players.length >= 6;
  const effectiveImpostorCount: 1 | 2 = canHaveTwoImpostors ? config.impostorCount : 1;

  const handleRename = (id: string, name: string) => {
    onChange({
      ...config,
      players: config.players.map((p) => (p.id === id ? { ...p, name } : p)),
    });
  };

  const handleRemove = (id: string) => {
    if (config.players.length <= 3) return;
    sound.tap();
    const nextPlayers = config.players.filter((p) => p.id !== id);
    onChange({
      ...config,
      players: nextPlayers,
      impostorCount: nextPlayers.length < 6 ? 1 : config.impostorCount,
    });
  };

  const handleAdd = () => {
    if (config.players.length >= 10) return;
    sound.tap();
    const nextNum = config.players.length + 1;
    onChange({
      ...config,
      players: [
        ...config.players,
        { id: `p-${Date.now()}-${nextNum}`, name: `Jogador ${nextNum}` },
      ],
    });
  };

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-68px)] w-full max-w-[440px] flex-col justify-between px-4 pb-36 pt-3">
      <div className="space-y-5">
        {/* Game Identity Hero Banner (Stitch Electric Social Arcade) */}
        <section className="relative overflow-hidden rounded-[2rem] bg-[#171C25] shadow-xl">
          <div className="relative h-44 w-full">
            <img
              src="/game-impostor.jpg"
              alt="O Impostor — LisisPlay"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171C25] via-[#171C25]/55 to-transparent" />

            <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#070B14]/85 px-2.5 py-1 font-display text-[10px] font-extrabold uppercase tracking-wider text-[#F8FAFC] backdrop-blur-md">
                <Flame className="h-3.5 w-3.5 text-[#FF6B35]" />
                Blefe &amp; Dedução
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#070B14]/85 px-2.5 py-1 font-display text-[10px] font-extrabold uppercase tracking-wider text-[#19D8F2] backdrop-blur-md">
                <Timer className="h-3 w-3" />
                3–10 Jog.
              </span>
            </div>

            <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
              <div>
                <span className="font-display block text-[10px] font-extrabold uppercase tracking-widest text-[#00FFA3]">
                  Modo Passe &amp; Jogue
                </span>
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#F8FAFC]">
                  O Impostor
                </h2>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1B2029]/90 text-[#00FFA3] shadow-md">
                <EyeOff className="h-5 w-5" />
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
              Sentem-se em círculo. O aparelho passa em segredo de mão em mão: todos sabem a
              palavra secreta, menos o Impostor.
            </p>
          </div>
        </div>

        {/* Na Roda — 2-Column Tactile Player Cards */}
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2 px-1">
            <div className="flex items-center gap-2">
              <h3 className="font-display text-lg font-extrabold text-[#F8FAFC]">Na Roda</h3>
              <span className="rounded-full bg-[#00F5D4]/18 px-2.5 py-0.5 font-display text-[11px] font-extrabold text-[#00F5D4]">
                {config.players.length} Jogadores
              </span>
            </div>

            {config.players.length < 10 && (
              <button
                type="button"
                onClick={handleAdd}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#262A34] px-3 font-display text-xs font-extrabold text-[#00F5D4] transition active:scale-95 hover:text-[#00FFA3]"
              >
                <UserPlus className="h-3.5 w-3.5" />
                <span>Adicionar</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2">
            {config.players.map((player, idx) => {
              const tone = AVATAR_TONES[idx % AVATAR_TONES.length];
              const isHostSlot = idx === 0;
              return (
                <div
                  key={player.id}
                  className="flex items-center justify-between gap-1.5 rounded-2xl bg-[#262A34] p-2.5 shadow-sm"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-2">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-xs font-extrabold ring-1 ${tone}`}
                    >
                      {getInitials(player.name, idx)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <input
                        type="text"
                        value={player.name}
                        maxLength={16}
                        placeholder={`Jogador ${idx + 1}`}
                        onChange={(e) => handleRename(player.id, e.target.value)}
                        className="w-full bg-transparent font-display text-xs font-bold text-[#F8FAFC] placeholder:text-[#94A3B8]/60 focus:text-[#00F5D4] focus:outline-none"
                      />
                      <span className="flex items-center gap-1 text-[10px] text-[#94A3B8]">
                        {isHostSlot && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#00FFA3]" />
                        )}
                        {isHostSlot ? 'Anfitrião' : 'Pronto'}
                      </span>
                    </div>
                  </div>

                  {config.players.length > 3 && !isHostSlot ? (
                    <button
                      type="button"
                      onClick={() => handleRemove(player.id)}
                      aria-label={`Remover ${player.name}`}
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#94A3B8] transition active:scale-90 hover:bg-[#1B2029] hover:text-[#FF3366]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00FFA3]/75" />
                  )}
                </div>
              );
            })}
          </div>
          <p className="px-1 text-[11px] text-[#94A3B8]">
            Toca em qualquer nome para editar · Mínimo 3, máximo 10 jogadores.
          </p>
        </section>

        {/* Regras da Partida */}
        <section className="space-y-3">
          <div className="px-1">
            <h3 className="font-display text-lg font-extrabold text-[#F8FAFC]">
              Regras da Partida
            </h3>
            <p className="text-xs text-[#94A3B8]">
              Ajusta os parâmetros antes de rodar o aparelho.
            </p>
          </div>

          {/* Quantidade de Infiltrados */}
          <div className="rounded-2xl bg-[#171C25] p-3.5 shadow-sm">
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-[#FF3366]" />
                <span className="font-display text-xs font-extrabold text-[#F8FAFC]">
                  Quantidade de Infiltrados
                </span>
              </div>
              <span className="font-display text-[10px] font-extrabold uppercase tracking-wider text-[#94A3B8]">
                {canHaveTwoImpostors ? 'Sorteio Cego' : '2 c/ 6+ jog.'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-[#1B2029] p-1">
              {([1, 2] as const).map((count) => {
                const disabled = count === 2 && !canHaveTwoImpostors;
                const selected = effectiveImpostorCount === count;
                return (
                  <button
                    key={count}
                    type="button"
                    disabled={disabled}
                    onClick={() => {
                      sound.tap();
                      onChange({ ...config, impostorCount: count });
                    }}
                    className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl font-display text-xs font-extrabold transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-35 ${
                      selected
                        ? 'bg-[#00F5D4] text-[#070B14] shadow-sm'
                        : 'bg-transparent text-[#94A3B8] hover:text-[#F8FAFC]'
                    }`}
                  >
                    {count === 1 ? <User className="h-4 w-4" /> : <Users className="h-4 w-4" />}
                    <span>
                      {count} {count === 1 ? 'Impostor' : 'Impostores'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tema das Palavras (Baralhos Moçambicanos) */}
          <div className="rounded-2xl bg-[#171C25] p-3.5 shadow-sm">
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-[#00F5D4]" />
                <span className="font-display text-xs font-extrabold text-[#F8FAFC]">
                  Tema das Palavras
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  sound.tap();
                  onChange({ ...config, deckId: RANDOM_IMPOSTOR_DECK_ID });
                }}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-display text-[10px] font-extrabold uppercase tracking-wider transition active:scale-95 ${
                  config.deckId === RANDOM_IMPOSTOR_DECK_ID
                    ? 'bg-[#00F5D4] text-[#070B14]'
                    : 'bg-[#1B2029] text-[#00F5D4]'
                }`}
              >
                <Dices className="h-3.5 w-3.5" />
                Aleatório
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {WORD_DECKS.map((deck) => {
                const selected = config.deckId === deck.id;
                return (
                  <button
                    key={deck.id}
                    type="button"
                    onClick={() => {
                      sound.tap();
                      onChange({ ...config, deckId: deck.id });
                    }}
                    className={`flex min-h-[48px] flex-col justify-center rounded-2xl px-3 py-2.5 text-left transition active:scale-[0.98] ${
                      selected
                        ? 'bg-[#31353F] text-[#00F5D4] ring-1 ring-[#00F5D4]/55'
                        : 'bg-[#1B2029] text-[#B9CAC4] hover:text-[#F8FAFC]'
                    }`}
                  >
                    <span className="truncate font-display text-xs font-extrabold">
                      {deck.name}
                    </span>
                    <span className="mt-0.5 truncate text-[10px] text-[#94A3B8]">
                      {deck.words.slice(0, 2).join(' · ')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tempo de Interrogatório / Debate */}
          <div className="rounded-2xl bg-[#171C25] p-3.5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Timer className="h-4 w-4 text-[#FF6B35]" />
                <span className="font-display text-xs font-extrabold text-[#F8FAFC]">
                  Tempo de Debate
                </span>
              </div>
              <span className="font-display text-[10px] font-extrabold uppercase tracking-wider text-[#FF6B35]">
                Ao Vivo
              </span>
            </div>

            <div className="grid grid-cols-3 gap-1.5 rounded-2xl bg-[#1B2029] p-1">
              {[
                { seconds: 120, label: '2 min' },
                { seconds: 180, label: '3 min' },
                { seconds: 0, label: 'Ilimitado' },
              ].map((opt) => {
                const selected = config.debateSeconds === opt.seconds;
                return (
                  <button
                    key={opt.seconds}
                    type="button"
                    onClick={() => {
                      sound.tap();
                      onChange({ ...config, debateSeconds: opt.seconds });
                    }}
                    className={`min-h-[42px] rounded-xl font-display text-xs font-extrabold transition ${
                      selected
                        ? 'bg-[#31353F] text-[#00FFA3] shadow-sm'
                        : 'bg-transparent text-[#94A3B8] hover:text-[#F8FAFC]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dica Amigável ao Impostor */}
          <button
            type="button"
            role="switch"
            aria-checked={config.showCategoryToImpostor}
            onClick={() => {
              sound.tap();
              onChange({
                ...config,
                showCategoryToImpostor: !config.showCategoryToImpostor,
              });
            }}
            className="flex w-full items-center justify-between gap-3 rounded-2xl bg-[#171C25] p-3.5 text-left shadow-sm transition active:scale-[0.99]"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1B2029] text-[#19D8F2]">
                <Lightbulb className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <span className="font-display block text-xs font-extrabold text-[#F8FAFC]">
                  Dica Amigável ao Impostor
                </span>
                <span className="mt-0.5 block text-[11px] leading-tight text-[#94A3B8]">
                  Mostra o tema do baralho para quem não sabe a palavra secreta.
                </span>
              </div>
            </div>

            <span
              className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
                config.showCategoryToImpostor ? 'bg-[#00F5D4]' : 'bg-[#31353F]'
              }`}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-[#070B14] shadow-md transition-transform ${
                  config.showCategoryToImpostor ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </span>
          </button>
        </section>
      </div>

      {/* Sticky Bottom Zone CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-[#070B14] via-[#070B14]/95 to-transparent px-4 pt-4 pb-safe">
        <div className="mx-auto max-w-[440px]">
          <button
            type="button"
            onClick={onStart}
            className="flex min-h-[56px] w-full items-center justify-center gap-2 rounded-full bg-[#00F5D4] px-5 font-display text-base font-extrabold text-[#070B14] shadow-[0_8px_28px_rgba(0,245,212,0.34)] transition active:scale-[0.98]"
          >
            <Play className="h-5 w-5 fill-current" />
            <span>Iniciar Rodada (Passa o Celular)</span>
          </button>
          <p className="mt-2 text-center font-display text-[10px] font-extrabold uppercase tracking-widest text-[#94A3B8]">
            Cuidado com olhares curiosos ao iniciar!
          </p>
        </div>
      </div>
    </div>
  );
}
