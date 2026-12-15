import React, { useSyncExternalStore } from "react";
import { Pause, Play } from "lucide-react";
import { pick } from "@/contexts/LanguageContext";
import { NEW_YEAR_DAY_AUDIO } from "@/lib/finDeAno2026Audio";
import { getNarrationState, seekNarration, subscribeNarration, toggleNarration } from "@/lib/narrationStore";

const COPY = {
  listen: { es: "Escuchar audioguía", en: "Listen to the audio guide", fr: "Écouter l’audioguide" },
  pause: { es: "Pausar audioguía", en: "Pause the audio guide", fr: "Mettre l’audioguide en pause" },
  day: { es: "Día", en: "Day", fr: "Jour" },
  language: { es: "En español", en: "Audio in Spanish", fr: "Audio en espagnol" },
  seek: { es: "Posición de reproducción", en: "Playback position", fr: "Position de lecture" },
  guide: { es: "Audioguía", en: "Audio guide", fr: "Audioguide" },
};

function formatTime(seconds) {
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

const noActiveAudio = () => null;

export default function NewYearDayAudio({ day, lang }) {
  const track = NEW_YEAR_DAY_AUDIO[day.id];
  const active = useSyncExternalStore(subscribeNarration, () => {
    const state = getNarrationState();
    return track && state.src === track.src ? state : null;
  }, noActiveAudio);
  if (!track) return null;

  const playing = Boolean(active?.playing);
  const dayLabel = `${pick(COPY.day, lang)} ${track.number}`;
  const languageId = `findeano-audio-language-${day.id}`;
  const duration = Number.isFinite(active?.duration) ? active.duration : 0;
  const position = Math.max(0, Math.min(duration, active?.currentTime || 0));
  const Icon = playing ? Pause : Play;

  return (
    <div className="mt-6 max-w-md rounded-xl border border-[#2C2621]/15 bg-[#FDFBF7] p-3"
      data-testid={`findeano-audio-${day.id}`}>
      <button
        type="button"
        aria-describedby={languageId}
        className="flex min-h-11 w-full items-center gap-3 rounded-lg text-left text-[#2C2621] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#893D23]"
        onClick={() => toggleNarration(track.src, {
          title: pick(day.title, lang),
          eyebrow: `${pick(COPY.guide, lang)} · ${dayLabel}`,
          sectionTestId: `findeano-audio-${day.id}`,
        })}
      >
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#893D23] text-white" aria-hidden="true">
          <Icon className="h-4 w-4" fill="currentColor" />
        </span>
        <span className="text-sm font-semibold">{pick(playing ? COPY.pause : COPY.listen, lang)} · {dayLabel}</span>
      </button>
      <p id={languageId} className="mt-1 pl-14 text-xs text-[#5C5248]">{pick(COPY.language, lang)}</p>
      {duration > 0 && (
        <div className="mt-2 flex items-center gap-3 px-1 text-xs tabular-nums text-[#5C5248]">
          <span aria-hidden="true">{formatTime(position)}</span>
          <input type="range" min={0} max={duration} step="any" value={position}
            className="h-7 min-w-0 flex-1 accent-[#893D23]"
            aria-label={`${pick(COPY.seek, lang)} · ${dayLabel}`}
            aria-valuetext={`${formatTime(position)} / ${formatTime(duration)}`}
            onChange={(event) => seekNarration(Number(event.target.value))} />
          <span aria-hidden="true">{formatTime(duration)}</span>
        </div>
      )}
    </div>
  );
}
