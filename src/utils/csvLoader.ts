import Papa from "papaparse";
import type { Word } from "../types/Word";

function normalizeAuxiliary(
  value?: string
): "haben" | "sein" | undefined {
  if (!value) return undefined;

  const normalized = value.trim().toLowerCase();

  const habenForms = [
    "habe",
    "hast",
    "hat",
    "haben",
    "habt",
    "hatte",
    "hatten",
    "gehabt",
  ];

  const seinForms = [
    "bin",
    "bist",
    "ist",
    "sind",
    "seid",
    "war",
    "waren",
    "gewesen",
  ];

  if (habenForms.includes(normalized)) {
    return "haben";
  }

  if (seinForms.includes(normalized)) {
    return "sein";
  }

  return undefined;
}

export async function loadWords(): Promise<Word[]> {
  const response = await fetch(`${import.meta.env.BASE_URL}words.csv`);
  const csvText = await response.text();

  const result = Papa.parse(csvText, {
    header: true,
    skipEmptyLines: true,
  });

  return result.data.map((row: any) => ({
    lemma: row.lemma,
    wortart: row.wortart,

    genus: row.genus || undefined,
    genitiv: row.genitiv || undefined,
    plural: row.plural || undefined,

    infinitive: row.infinitive || undefined,
    thirdPersonSingularPresent:
      row["3p_singular_present"] || undefined,
    preterite: row.preterite || undefined,
    partizipII: row.partizip_ii || undefined,

    auxiliary: normalizeAuxiliary(row.auxiliary),

    komparativ: row.komparativ || undefined,
    superlativ: row.superlativ || undefined,

    first_definition: row.first_definition || undefined,
    first_example: row.first_example || undefined,

    english: row.english || undefined,
  }));
}