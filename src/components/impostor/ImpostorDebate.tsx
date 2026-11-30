import { useEffect, useState } from 'react';
import {
  BookOpen,
  Dices,
  Flame,
  Info,
  Pause,
  Play,
  Plus,
  Search,
  Sparkles,
  Timer,
  Vote,
  X,
} from 'lucide-react';
import { ImpostorMatch, ImpostorPlayer } from '../../types';
import { sound } from '../../lib/audio';
import { pickRandom } from '../../lib/shuffle';

interface ImpostorDebateProps {
  players: ImpostorPlayer[];
  match: ImpostorMatch;
  initialSeconds: number; // 0 = Ilimitado
  onGoToVote: () => void;
}

const AVATAR_TONES = [
  'bg-[#FF6B35]/20 text-[#FF6B35]',
  'bg-[#00F5D4]/20 text-[#00F5D4]',
  'bg-[#FF3366]/20 text-[#FF3366]',
  'bg-[#19D8F2]/20 text-[#19D8F2]',
  'bg-[#00FFA3]/20 text-[#00FFA3]',
  'bg-[#FACC15]/20 text-[#FACC15]',
];

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function getInitials(name: string): string {
  const clean = name.trim();
  if (!clean) return 'JG';
  const parts = clean.split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return clean.slice(0, 2).toUpperCase();
}

export function ImpostorDebate({
  players,
  match,
  initialSeconds,
  onGoToVote,
}: ImpostorDebateProps) {
  const isUnlimited = initialSeconds === 0;
  const [totalSeconds, setTotalSeconds] = useState(isUnlimited ? 0 : initialSeconds);
  const [secondsLeft, setSecondsLeft] = useState(isUnlimited ? 0 : initialSeconds);
  const [running, setRunning] = useState(!isUnlimited);
  const [suspectIds, setSuspectIds] = useState<string[]>([]);
  const [activeSpeakerId, setActiveSpeakerId] = useState<string>(match.firstSpeakerId);
  const [drawnBanner, setDrawnBanner] = useState<string | null>(null);
  const [showQuickRules, setShowQuickRules] = useState(false);

  const activeSpeaker = players.find((p) => p.id === activeSpeakerId) ?? players[0];

  const isUrgent = !isUnlimited && secondsLeft <= 30 && secondsLeft > 0;
  const isFinished = !isUnlimited && secondsLeft === 0;

  useEffect(() => {
    if (isUnlimited || !running || secondsLeft <= 0) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        const next = prev - 1;
        if (next === 0) {
          sound.roundEnd();
          setRunning(false);
          return 0;
        }
        if (next <= 10) {
          sound.urgentTick();
        }
        return next;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isUnlimited, running, secondsLeft]);

  const handleToggleTimer = () => {
    sound.tap();
    if (isUnlimited) return;
    if (isFinished) {
      setSecondsLeft(60);
      setTotalSeconds(Math.max(60, totalSeconds));
      setRunning(true);
    } else {
      setRunning((r) => !r);
    }
  };

  const handleAdd30 = () => {
    sound.tap();
    if (isUnlimited) return;
    setSecondsLeft((s) => {
      const next = s + 30;
      setTotalSeconds((t) => Math.max(t, next));
      return next;
    });
    setRunning(true);
  };

  const toggleSuspect = (playerId: string) => {
    sound.tap();
    setSuspectIds((prev) =>
      prev.includes(playerId) ? prev.filter((id) => id !== playerId) : [...prev, playerId],
    );
  };

  const handleDrawSpeaker = () => {
    sound.reveal();
    const chosen = pickRandom(players);
    setActiveSpeakerId(chosen.id);
    setDrawnBanner(`${chosen.name} faz a próxima pista / pergunta!`);
  };

  // SVG Circular Ring math (r = 96 -> circumference ≈ 603.19)
  const radius = 96;
  const circumference = 2 * Math.PI * radius;
  const fraction = isUnlimited || totalSeconds === 0 ? 1 : Math.max(0, secondsLeft / totalSeconds);
  const strokeDashoffset = circumference * (1 - fraction);

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-68px)] w-full max-w-[440px] flex-col gap-4 px-4 pb-8 pt-3">
      {/* Phase Tracker Banner */}
      <section className="flex items-center justify-between gap-2 rounded-2xl bg-[#0F172A]/90 p-3.5 shadow-xl backdrop-blur-md">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1B2029] text-[#FF3366]">
            <Flame className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <h2 className="font-display truncate text-base font-extrabold text-[#F8FAFC]">
              O Impostor · {match.categoryName}
            </h2>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 animate-ping rounded-full bg-[#FF6B35]" />
              <span className="font-display truncate text-[10px] font-extrabold uppercase tracking-wider text-[#FF6B35]">
                Fase 2: Debate &amp; Pistas
              </span>
            </div>
          </div>
        </div>

        <span className="shrink-0 rounded-full bg-[#1B2029] px-2.5 py-1 font-display text-[10px] font-extrabold text-[#FF6B35]">
          {match.impostorIds.length} {match.impostorIds.length === 1 ? 'Impostor' : 'Impostores'}
        </span>
      </section>

      {/* Big Neon Circular Countdown Timer */}
      <section className="relative flex flex-col items-center justify-center py-1">
        <div className="pointer-events-none absolute -z-10 h-52 w-52 rounded-full bg-[#00F5D4]/10 blur-3xl" />
        <div className="pointer-events-none absolute -z-10 h-40 w-40 rounded-full bg-[#FF6B35]/10 blur-2xl" />

        <div className="relative flex h-60 w-60 items-center justify-center">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 224 224" aria-hidden="true">
            <circle
              cx="112"
              cy="112"
              r={radius}
              fill="none"
              stroke="#1B2029"
              strokeWidth="11"
              opacity="0.85"
            />
            <circle
              cx="112"
              cy="112"
              r="82"
              fill="none"
              stroke="#31353F"
              strokeWidth="2"
              strokeDasharray="4 8"
              opacity="0.65"
            />
            <circle
              cx="112"
              cy="112"
              r={radius}
              fill="none"
              stroke={isUrgent || isFinished ? '#FF3366' : '#00F5D4'}
              strokeWidth="11"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-[stroke-dashoffset,stroke] duration-500 ease-linear"
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="flex items-center gap-1 font-display text-[10px] font-extrabold uppercase tracking-widest text-[#B9CAC4]">
              <Timer className="h-3.5 w-3.5 text-[#00FFA3]" />
              {isUnlimited ? 'Tempo Livre' : isFinished ? 'Tempo Fim' : 'Tempo Restante'}
            </span>

            <span
              className={`font-display my-1 text-4xl font-extrabold tabular-nums tracking-tight drop-shadow-[0_0_16px_rgba(0,245,212,0.35)] ${
                isUrgent || isFinished ? 'text-[#FF3366]' : 'text-[#F8FAFC]'
              }`}
            >
              {isUnlimited ? 'LIVRE' : formatClock(secondsLeft)}
            </span>

            {!isUnlimited && (
              <div className="mt-1 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleToggleTimer}
                  className="inline-flex min-h-[30px] items-center gap-1 rounded-full bg-[#262A34] px-3 font-display text-[10px] font-extrabold uppercase text-[#00F5D4] transition active:scale-95"
                >
                  {running && !isFinished ? (
                    <>
                      <Pause className="h-3 w-3" />
                      Pausar
                    </>
                  ) : (
                    <>
                      <Play className="h-3 w-3 fill-current" />
                      {isFinished ? '+1:00' : 'Retomar'}
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleAdd30}
                  className="inline-flex min-h-[30px] items-center gap-0.5 rounded-full bg-[#262A34] px-2.5 font-display text-[10px] font-extrabold text-[#00FFA3] transition active:scale-95"
                >
                  <Plus className="h-3 w-3" />
                  30s
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#1B2029] px-3.5 py-1.5 text-xs text-[#94A3B8]">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#00FFA3]" />
          <span>
            {isUnlimited
              ? 'Debatam ao vosso ritmo antes da votação'
              : 'Alerta sonoro ativo nos últimos 10 segundos'}
          </span>
        </div>
      </section>

      {/* Dica do Árbitro / First Speaker Hook */}
      <section className="rounded-2xl bg-gradient-to-r from-[#0F172A] to-[#1B2029] p-4 shadow-lg">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FF6B35]/20 text-[#FF6B35]">
            <Sparkles className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-display text-[10px] font-extrabold uppercase tracking-wider text-[#FF6B35]">
                Radar da Roda
              </span>
              <span className="text-[11px] text-[#94A3B8]">• Sentido horário</span>
            </div>
            <p className="mt-1 text-sm leading-snug text-[#F8FAFC]">
              <strong className="text-[#00FFA3]">{activeSpeaker.name}</strong> começa a dar{' '}
              <strong>1 palavra-pista</strong> ligada ao tema! Depois todos questionam quem parece
              estar a blefar.
            </p>
          </div>
        </div>
      </section>

      {/* Drawn Speaker Notification Banner */}
      {drawnBanner && (
        <div className="animate-pop-in flex items-center justify-between gap-3 rounded-2xl bg-[#00F5D4] p-3.5 text-[#070B14] shadow-xl">
          <div className="min-w-0">
            <span className="font-display block text-[10px] font-extrabold uppercase tracking-widest opacity-80">
              Sorteado da Roda
            </span>
            <p className="font-display truncate text-sm font-extrabold">{drawnBanner}</p>
          </div>
          <button
            type="button"
            onClick={() => setDrawnBanner(null)}
            aria-label="Fechar aviso"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black/15"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Na Mesa — Interactive Suspicion List */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <h3 className="font-display text-lg font-extrabold text-[#F8FAFC]">Na Mesa</h3>
            <span className="rounded-full bg-[#262A34] px-2.5 py-0.5 font-display text-[10px] font-extrabold text-[#00F5D4]">
              {players.length} Vivos
            </span>
          </div>
          <span className="text-[11px] text-[#94A3B8]">Toca para marcar suspeitos</span>
        </div>

        <div className="space-y-2">
          {players.map((p, idx) => {
            const isSuspect = suspectIds.includes(p.id);
            const isSpeaker = p.id === activeSpeakerId;
            const tone = AVATAR_TONES[idx % AVATAR_TONES.length];
            return (
              <div
                key={p.id}
                className={`flex items-center justify-between gap-2.5 rounded-2xl p-3 shadow-md transition-colors ${
                  isSuspect ? 'bg-[#1B2029] ring-1 ring-[#FF6B35]/40' : 'bg-[#0F172A]/85'
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-display text-xs font-extrabold ${tone}`}
                  >
                    {getInitials(p.name)}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-display truncate text-sm font-extrabold text-[#F8FAFC]">
                        {p.name}
                      </span>
                      {isSpeaker && (
                        <span className="rounded-full bg-[#00FFA3]/15 px-2 py-0.5 font-display text-[9px] font-extrabold uppercase text-[#00FFA3]">
                          1.ª Pista
                        </span>
                      )}
                    </div>
                    <span
                      className={`text-xs ${
                        isSuspect
                          ? 'font-semibold text-[#FF6B35]'
                          : isSpeaker
                            ? 'text-[#00FFA3]'
                            : 'text-[#94A3B8]'
                      }`}
                    >
                      {isSuspect
                        ? 'Marcado sob suspeita!'
                        : isSpeaker
                          ? 'Inicia a rodada de pistas'
                          : 'Na roda'}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleSuspect(p.id)}
                  className={`flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl px-3 font-display text-[11px] font-extrabold transition active:scale-95 ${
                    isSuspect
                      ? 'bg-[#FF6B35]/20 text-[#FF6B35]'
                      : 'bg-[#262A34] text-[#B9CAC4]'
                  }`}
                >
                  <Search className="h-3.5 w-3.5" />
                  <span>{isSuspect ? 'Suspeito' : 'Inocente'}</span>
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Quick Assistant Micro-Tools Row */}
      <section className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={handleDrawSpeaker}
          className="flex flex-col items-center justify-center rounded-2xl bg-[#0F172A]/90 p-3 text-center shadow-md transition active:scale-95 hover:bg-[#1B2029]"
        >
          <div className="mb-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#00F5D4]/15 text-[#00F5D4]">
            <Dices className="h-4 w-4" />
          </div>
          <span className="font-display text-[11px] font-extrabold uppercase text-[#00F5D4]">
            Sortear Ordem
          </span>
          <span className="mt-0.5 text-[11px] text-[#94A3B8]">Quem pergunta agora</span>
        </button>

        <button
          type="button"
          onClick={() => {
            sound.tap();
            setShowQuickRules(true);
          }}
          className="flex flex-col items-center justify-center rounded-2xl bg-[#0F172A]/90 p-3 text-center shadow-md transition active:scale-95 hover:bg-[#1B2029]"
        >
          <div className="mb-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#FF6B35]/15 text-[#FF6B35]">
            <BookOpen className="h-4 w-4" />
          </div>
          <span className="font-display text-[11px] font-extrabold uppercase text-[#FF6B35]">
            Regras Rápidas
          </span>
          <span className="mt-0.5 text-[11px] text-[#94A3B8]">Como blefar e acusar</span>
        </button>
      </section>

      {/* Primary Bottom Decision CTA Panel */}
      <section className="mt-1 pb-safe">
        <div className="rounded-2xl bg-[#0F172A]/90 p-4 shadow-2xl backdrop-blur-xl">
          <button
            type="button"
            onClick={() => {
              sound.go();
              onGoToVote();
            }}
            className="flex h-14 min-h-[56px] w-full items-center justify-center gap-2 rounded-full bg-[#00F5D4] px-5 font-display text-sm font-extrabold uppercase tracking-wider text-[#070B14] shadow-[0_8px_24px_-4px_rgba(0,245,212,0.42)] transition active:scale-[0.98]"
          >
            <Vote className="h-5 w-5" />
            <span>Ir para Votação de Eliminação</span>
          </button>
          <div className="mt-2 flex items-center justify-center gap-1.5 text-center text-xs text-[#94A3B8]">
            <Info className="h-3.5 w-3.5 shrink-0" />
            <span>Decidam juntos e acusem o suspeito mais votado</span>
          </div>
        </div>
      </section>

      {/* Quick Rules Bottom Drawer */}
      {showQuickRules && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#070B14]/85 p-4 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowQuickRules(false);
          }}
        >
          <div className="animate-slide-up flex w-full max-w-[420px] flex-col gap-3.5 rounded-3xl bg-[#0F172A] p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#FF6B35]" />
                <h3 className="font-display text-lg font-extrabold text-[#F8FAFC]">
                  Regras do Impostor
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowQuickRules(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1B2029] text-[#94A3B8]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2.5 text-xs leading-relaxed text-[#DFE2F0]">
              <div className="rounded-2xl bg-[#1B2029] p-3">
                <strong className="text-[#00F5D4]">Cidadãos Inocentes:</strong> Sabem a palavra
                secreta. Digam apenas 1 palavra-pista subtil sem entregar o segredo ao Impostor.
              </div>
              <div className="rounded-2xl bg-[#1B2029] p-3">
                <strong className="text-[#FF3366]">O Impostor:</strong> Não sabe a palavra! Ouve
                com atenção, blefa com confiança e tenta descobrir qual é o segredo.
              </div>
              <div className="rounded-2xl bg-[#1B2029] p-3">
                <strong className="text-[#00FFA3]">Votação &amp; Última Cartada:</strong> Se
                apanharem o Impostor, ele ainda pode virar o jogo acertando a palavra entre 4
                opções!
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowQuickRules(false)}
              className="mt-1 h-12 rounded-full bg-[#262A34] font-display text-xs font-extrabold uppercase tracking-wider text-[#00F5D4]"
            >
              Entendido, voltar à roda
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
