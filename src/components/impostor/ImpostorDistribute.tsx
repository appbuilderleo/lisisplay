import { useEffect, useState } from 'react';
import {
  ArrowRight,
  EyeOff,
  Fingerprint,
  Info,
  Lock,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { ImpostorMatch, ImpostorPlayer } from '../../types';
import { sound } from '../../lib/audio';
import { getSyneFitStyle } from '../../lib/textFit';

interface ImpostorDistributeProps {
  players: ImpostorPlayer[];
  match: ImpostorMatch;
  showCategoryToImpostor: boolean;
  onComplete: () => void;
}

export function ImpostorDistribute({
  players,
  match,
  showCategoryToImpostor,
  onComplete,
}: ImpostorDistributeProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [holding, setHolding] = useState(false);
  const [hasSeenCurrent, setHasSeenCurrent] = useState(false);

  const player = players[currentIndex];
  const nextPlayer = players[currentIndex + 1] ?? null;
  const isImpostor = match.impostorIds.includes(player.id);
  const isLast = currentIndex === players.length - 1;

  // Garante que ao soltar o dedo em qualquer lugar do ecrã a palavra esconde imediatamente!
  useEffect(() => {
    if (!holding) return;
    const hide = () => setHolding(false);
    window.addEventListener('pointerup', hide);
    window.addEventListener('pointercancel', hide);
    window.addEventListener('blur', hide);
    return () => {
      window.removeEventListener('pointerup', hide);
      window.removeEventListener('pointercancel', hide);
      window.removeEventListener('blur', hide);
    };
  }, [holding]);

  const handleHoldStart = () => {
    if (holding) return;
    setHolding(true);
    setHasSeenCurrent(true);
    if (isImpostor) {
      sound.impostor();
    } else {
      sound.reveal();
    }
  };

  const handleNextPlayer = () => {
    sound.tap();
    setHolding(false);
    setHasSeenCurrent(false);
    if (isLast) {
      onComplete();
    } else {
      setCurrentIndex((i) => i + 1);
    }
  };

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-68px)] w-full max-w-[440px] select-none flex-col justify-between px-4 pb-safe pt-3">
      <div className="flex flex-1 flex-col gap-3.5">
        {/* Top Phase & Privacy Pills */}
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#262A34] px-3 py-1.5">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#00F5D4]" />
            <span className="font-display text-[10px] font-extrabold uppercase tracking-wider text-[#00F5D4]">
              Fase Secreta
            </span>
            <span className="text-[#3A4A46]">•</span>
            <span className="font-display text-[10px] font-extrabold text-[#B9CAC4]">
              {currentIndex + 1} de {players.length}
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#262A34] px-3 py-1.5">
            <Shield className="h-3.5 w-3.5 text-[#FF6B35]" />
            <span className="font-display text-[10px] font-extrabold uppercase tracking-wider text-[#B9CAC4]">
              100% Privado
            </span>
          </div>
        </div>

        {/* Pass-the-Phone Banner */}
        <div className="relative overflow-hidden rounded-2xl bg-[#1B2029] p-4 shadow-lg">
          <div className="pointer-events-none absolute -bottom-6 -right-6 h-28 w-28 rounded-full bg-[#00F5D4]/12 blur-2xl" />
          <div className="relative flex items-center gap-3.5">
            <div className="relative flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-[#31353F] text-[#00F5D4] shadow-inner">
              <Smartphone className="h-7 w-7" />
              <span className="absolute -right-1 -top-1 flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF6B35] opacity-75" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-[#FF6B35]" />
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <span className="font-display block text-[10px] font-extrabold uppercase tracking-wider text-[#B9CAC4]">
                Passa o celular para:
              </span>
              <div className="mt-0.5 flex items-baseline gap-2">
                <span className="font-display truncate text-2xl font-extrabold uppercase text-[#D7FFF3]">
                  {player.name}
                </span>
                <span className="shrink-0 rounded-full bg-[#00F5D4]/12 px-2 py-0.5 font-display text-[11px] font-bold text-[#00F5D4]">
                  {currentIndex + 1} de {players.length}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Privacy Warning Callout */}
        <div className="flex items-center gap-3 rounded-xl bg-[#171C25] px-4 py-2.5 text-[#B9CAC4]">
          <EyeOff className="h-5 w-5 shrink-0 text-[#FF6B35]" />
          <p className="text-xs leading-snug">
            Olha em volta! <strong className="text-[#F8FAFC]">Ninguém pode estar a espreitar</strong>{' '}
            o ecrã contigo agora.
          </p>
        </div>

        {/* GIANT INTERACTIVE BIOMETRIC HOLD-TO-REVEAL CARD */}
        <div
          onContextMenu={(e) => e.preventDefault()}
          className={`relative flex min-h-[330px] w-full flex-1 flex-col items-center justify-center overflow-x-clip rounded-[1.75rem] p-6 text-center shadow-2xl transition-all duration-200 ${
            holding
              ? isImpostor
                ? 'border-2 border-[#FF6B35] bg-[#262A34] shadow-[0_0_32px_rgba(255,107,53,0.22)]'
                : 'border-2 border-[#00F5D4] bg-[#262A34] shadow-[0_0_32px_rgba(0,245,212,0.18)]'
              : 'border border-white/8 bg-[#1B2029]'
          }`}
        >
          {/* Ambient Rim Glow */}
          <div
            className={`pointer-events-none absolute inset-0 bg-gradient-to-b from-[#00F5D4]/8 via-transparent to-[#FF6B35]/8 transition-opacity duration-200 ${
              holding ? 'opacity-100' : 'opacity-40'
            }`}
          />

          {!holding ? (
            /* COVERED STATE: Vault + Biometric Fingerprint Hold Scanner */
            <div className="relative z-10 flex w-full flex-col items-center">
              <div className="mb-3.5 flex h-18 w-18 items-center justify-center rounded-full bg-[#262A34] shadow-inner">
                <Lock className="h-9 w-9 text-[#00F5D4]" />
              </div>

              <h3 className="font-display text-xl font-extrabold text-[#F8FAFC]">
                Palavra Protegida
              </h3>
              <p className="mt-1 mb-6 max-w-[260px] text-xs leading-relaxed text-[#B9CAC4]">
                Pressiona e mantém o dedo no leitor para descobrir a tua identidade nesta rodada.
              </p>

              {/* Biometric Fingerprint Hold Button */}
              <button
                type="button"
                aria-label="Pressiona e segura para revelar a tua identidade"
                onPointerDown={(e) => {
                  e.preventDefault();
                  handleHoldStart();
                }}
                onKeyDown={(e) => {
                  if (e.key === ' ' || e.key === 'Enter') handleHoldStart();
                }}
                onKeyUp={() => setHolding(false)}
                className="relative flex h-28 w-28 touch-none flex-col items-center justify-center rounded-full bg-[#31353F] shadow-xl transition-transform duration-150 active:scale-95"
              >
                <span className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-[#00F5D4]/20" />
                <Fingerprint className="pointer-events-none h-11 w-11 text-[#00F5D4]" />
                <span className="pointer-events-none mt-1 font-display text-[11px] font-extrabold uppercase tracking-widest text-[#00F5D4]">
                  SEGURE
                </span>
              </button>

              <span className="mt-3 text-xs font-medium text-[#83948F]">
                {hasSeenCurrent
                  ? 'Identidade lida! Segura novamente se precisares rever.'
                  : 'Esconde automaticamente ao soltar'}
              </span>
            </div>
          ) : isImpostor ? (
            /* REVEALED: IMPOSTOR (shown ONLY while finger is held down) */
            <div className="animate-pop-in relative z-10 flex w-full flex-col items-center">
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#FF6B35]/20 px-3.5 py-1 text-[#FF6B35]">
                <ShieldAlert className="h-4 w-4" />
                <span className="font-display text-[11px] font-extrabold uppercase tracking-wider">
                  Alerta · Infiltrado
                </span>
              </div>

              <span className="font-display text-[10px] font-extrabold uppercase tracking-widest text-[#B9CAC4]">
                A tua identidade secreta
              </span>

              <div className="my-3 w-full rounded-2xl bg-[#0A0E17] px-4 py-5 shadow-inner">
                <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-[#FF6B35] sm:text-4xl">
                  ÉS O IMPOSTOR!
                </h2>
                {showCategoryToImpostor && (
                  <p className="mt-2 font-display text-xs font-bold text-[#19D8F2]">
                    Tema: {match.categoryName}
                  </p>
                )}
              </div>

              <div className="mt-1 flex w-full items-start gap-2.5 rounded-xl bg-[#171C25]/80 p-3 text-left">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B35]" />
                <p className="text-xs leading-relaxed text-[#DFE2F0]">
                  Não sabes a palavra secreta. Ouve as pistas dos outros e improvisa com confiança!
                </p>
              </div>

              <span className="mt-3 font-display text-[10px] font-extrabold uppercase tracking-wider text-[#94A3B8]">
                Solta o dedo para esconder imediatamente
              </span>
            </div>
          ) : (
            /* REVEALED: CITIZEN / INNOCENT */
            <div className="animate-pop-in relative z-10 flex w-full flex-col items-center">
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#00F5D4]/15 px-3.5 py-1 text-[#00F5D4]">
                <ShieldCheck className="h-4 w-4" />
                <span className="font-display text-[11px] font-extrabold uppercase tracking-wider">
                  Cidadão Inocente
                </span>
              </div>

              <span className="font-display text-[10px] font-extrabold uppercase tracking-widest text-[#B9CAC4]">
                A palavra secreta ({match.categoryName})
              </span>

              <div className="my-3 w-full rounded-2xl bg-[#0A0E17] px-4 py-5 shadow-inner">
                <h2
                  style={getSyneFitStyle(match.secretWord)}
                  className="font-display w-full max-w-full break-words [overflow-wrap:anywhere] hyphens-auto font-extrabold leading-[1.15] tracking-tight text-[#00FFA3]"
                >
                  {match.secretWord}
                </h2>
              </div>

              <div className="mt-1 flex w-full items-start gap-2.5 rounded-xl bg-[#171C25]/80 p-3 text-left">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#00F5D4]" />
                <p className="text-xs leading-relaxed text-[#DFE2F0]">
                  Todos sabem esta palavra, exceto o{' '}
                  <strong className="text-[#FF6B35]">Impostor</strong>. Dá apenas 1 pista subtil
                  sem entregar o segredo!
                </p>
              </div>

              <span className="mt-3 font-display text-[10px] font-extrabold uppercase tracking-wider text-[#94A3B8]">
                Solta o dedo para esconder imediatamente
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Passing Prompt & Full-Pill CTA */}
      <div className="mt-4 flex flex-col gap-2.5 pb-2">
        <div className="flex items-center justify-between px-1">
          <span className="text-xs text-[#B9CAC4]">
            {isLast ? 'Próxima fase:' : 'Próximo jogador:'}
          </span>
          <span className="rounded-full bg-[#31353F] px-3 py-1 font-display text-xs font-extrabold text-[#F8FAFC]">
            {isLast
              ? 'Debate & Pistas'
              : `${nextPlayer.name.toUpperCase()} (${currentIndex + 2}/${players.length})`}
          </span>
        </div>

        <button
          type="button"
          onClick={handleNextPlayer}
          className="flex h-14 min-h-[56px] w-full items-center justify-center gap-2 rounded-full bg-[#00F5D4] px-5 font-display text-base font-extrabold text-[#070B14] shadow-[0_8px_28px_-4px_rgba(0,245,212,0.4)] transition active:scale-[0.98]"
        >
          <span>
            {isLast ? 'Já decorei, iniciar debate' : 'Já decorei, passar para o próximo'}
          </span>
          <ArrowRight className="h-5 w-5 stroke-[2.5]" />
        </button>
      </div>
    </div>
  );
}
