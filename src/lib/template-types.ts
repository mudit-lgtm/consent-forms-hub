/** Browser-safe template description shared by the PDF and DOCX generators. */
export type Block =
  | { t: "h"; text: string }
  | { t: "p"; text: string }
  | { t: "check"; text: string }
  | { t: "field"; label: string }
  | { t: "sig"; label: string };

export interface ConsentTemplate {
  /** Document title printed at the top of the file */
  title: string;
  /** One-line subtitle under the title */
  subtitle: string;
  /** Download filename stem, e.g. "child-travel-consent-form" */
  fileStem: string;
  blocks: Block[];
}
