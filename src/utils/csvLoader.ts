import Papa from "papaparse";
import type { Word } from "../types/Word";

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
    auxiliary: row.auxiliary || undefined,

    komparativ: row.komparativ || undefined,
    superlativ: row.superlativ || undefined,

    first_definition: row.first_definition || undefined,
    first_example: row.first_example || undefined,

    english: row.english || undefined,
  }));
}