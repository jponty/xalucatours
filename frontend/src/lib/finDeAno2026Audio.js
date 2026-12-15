// Match each file to the itinerary's stable date ID, not its display order.
const DAYS = {
  "27-dic": 1,
  "28-dic": 2,
  "29-dic": 3,
  "30-dic": 4,
  "31-dic": 5,
  "1-ene": 6,
};

export const NEW_YEAR_DAY_AUDIO = Object.fromEntries(
  Object.entries(DAYS).map(([id, number]) => [
    id,
    { number, src: `/audio/fin-de-ano-2026/dia-${number}.m4a` },
  ]),
);
