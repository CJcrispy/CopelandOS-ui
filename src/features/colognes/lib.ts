import type { Cologne, Season } from "@/shared/api/types";

/** At or below this, a bottle is marked as running low. */
const LOW_PERCENT = 15;

/** What to warn about, if anything. */
export function stockWarning({ remainingPercent }: Cologne) {
  if (remainingPercent === 0) return "Empty";
  return remainingPercent <= LOW_PERCENT ? "Running low" : null;
}

export function remainingText({ remainingPercent, sizeMl }: Cologne) {
  if (!sizeMl) return `${remainingPercent}% left`;
  return `About ${Math.round((sizeMl * remainingPercent) / 100)} of ${sizeMl} ml left`;
}

/** Every search word has to appear in the name, house or notes. */
export function filterColognes(
  colognes: Cologne[],
  search: string,
  season: Season | "",
) {
  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  return colognes.filter((cologne) => {
    const text = [
      cologne.name,
      cologne.house,
      cologne.topNotes,
      cologne.heartNotes,
      cologne.baseNotes,
    ]
      .join(" ")
      .toLowerCase();
    return (
      (!season || cologne.seasons.includes(season)) &&
      words.every((word) => text.includes(word))
    );
  });
}
