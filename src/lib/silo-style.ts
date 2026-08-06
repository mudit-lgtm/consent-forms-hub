import type { SiloId } from "@/data/forms";

/** Solid category colour (icon chips, thumbnail bars). */
export const siloTint: Record<SiloId, string> = {
  interview: "bg-cat-interview",
  medical: "bg-cat-medical",
  travel: "bg-cat-travel",
  nhs: "bg-cat-nhs",
  photo: "bg-cat-photo",
  waiver: "bg-cat-waiver",
  hipaa: "bg-cat-hipaa",
};

/** Soft tinted background + matching foreground for coloured icon chips. */
export const siloChip: Record<SiloId, string> = {
  interview: "bg-cat-interview/12 text-cat-interview",
  medical: "bg-cat-medical/12 text-cat-medical",
  travel: "bg-cat-travel/14 text-cat-travel",
  nhs: "bg-cat-nhs/12 text-cat-nhs",
  photo: "bg-cat-photo/12 text-cat-photo",
  waiver: "bg-cat-waiver/12 text-cat-waiver",
  hipaa: "bg-cat-hipaa/12 text-cat-hipaa",
};
