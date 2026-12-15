import React, { act } from "react";
import { createRoot } from "react-dom/client";
import fs from "fs";
import path from "path";
import { FIN_DE_ANO_ITINERARY } from "@/lib/programs/finDeAno2026";
import { NEW_YEAR_DAY_AUDIO } from "@/lib/finDeAno2026Audio";
import { getNarrationState, stopNarration } from "@/lib/narrationStore";
import NewYearDayAudio from "./NewYearDayAudio";

jest.mock("@/contexts/LanguageContext", () => ({
  pick: (value, lang) => value[lang] || value.es,
}));

const tracks = Object.entries(NEW_YEAR_DAY_AUDIO);

test("the six itinerary dates map to six distinct local audio files", () => {
  expect(tracks.map(([id]) => id)).toEqual(["27-dic", "28-dic", "29-dic", "30-dic", "31-dic", "1-ene"]);
  expect(tracks.map(([id]) => id)).toEqual(FIN_DE_ANO_ITINERARY.map(day => day.id));
  tracks.forEach(([, track], index) => {
    expect(track).toEqual({ number: index + 1, src: `/audio/fin-de-ano-2026/dia-${index + 1}.m4a` });
    const file = path.join(__dirname, "../../public", track.src);
    expect(fs.statSync(file).size).toBeGreaterThan(1_000_000);
  });
});

test("only the chosen track plays; controls identify the day and the audio language", () => {
  const OriginalAudio = window.Audio;
  const audio = new EventTarget();
  audio.play = jest.fn(() => {
    audio.dispatchEvent(new Event("play"));
    return Promise.resolve();
  });
  audio.pause = jest.fn(() => audio.dispatchEvent(new Event("pause")));
  window.Audio = jest.fn(() => audio);
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement("div");
  const root = createRoot(container);
  const render = (lang) => act(() => root.render(FIN_DE_ANO_ITINERARY.map(day => <NewYearDayAudio key={day.id} day={day} lang={lang} />)));
  const buttons = () => [...container.querySelectorAll("button")];
  const click = (index) => act(() => buttons()[index].click());

  try {
    render("es");
    expect(buttons()).toHaveLength(6);
    expect(window.Audio).not.toHaveBeenCalled();
    expect(buttons()[0].textContent).toBe("Escuchar audioguía · Día 1");
    for (let index = 0; index < tracks.length; index += 1) {
      click(index);
      expect(audio.src).toBe(tracks[index][1].src);
      expect(getNarrationState()).toMatchObject({
        sectionTestId: `findeano-audio-${tracks[index][0]}`, playing: true, duration: 0,
      });
      expect(buttons().filter(button => button.textContent.startsWith("Pausar"))).toEqual([buttons()[index]]);
    }
    expect(window.Audio).toHaveBeenCalledTimes(1);
    act(() => {
      audio.duration = 356.5;
      audio.currentTime = 31;
      audio.dispatchEvent(new Event("loadedmetadata"));
      audio.dispatchEvent(new Event("timeupdate"));
    });
    expect(container.querySelector('input[type="range"]').getAttribute("aria-valuetext")).toBe("0:31 / 5:56");
    click(5);
    expect(audio.pause).toHaveBeenCalledTimes(1);
    expect(getNarrationState().playing).toBe(false);
    click(5);
    expect(audio.currentTime).toBe(31);
    render("en");
    expect(buttons()[0].textContent).toBe("Listen to the audio guide · Day 1");
    expect(container.querySelector('[id="findeano-audio-language-27-dic"]').textContent).toBe("Audio in Spanish");
    render("fr");
    expect(buttons()[0].textContent).toBe("Écouter l’audioguide · Jour 1");
    expect(container.querySelector('[id="findeano-audio-language-27-dic"]').textContent).toBe("Audio en espagnol");
  } finally {
    act(() => { stopNarration(); root.unmount(); });
    window.Audio = OriginalAudio;
    delete global.IS_REACT_ACT_ENVIRONMENT;
  }
});
