export type Word = {
  lemma: string;
  wortart: string;

  genus?: string;
  genitiv?: string;
  plural?: string;

  infinitive?: string;
  thirdPersonSingularPresent?: string;
  preterite?: string;
  partizipII?: string;
  auxiliary?: string;

  komparativ?: string;
  superlativ?: string;

  first_definition?: string;
  first_example?: string;

  english?: string;
};