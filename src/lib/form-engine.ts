import type { Block, ConsentTemplate } from "./template-types";

export type FieldType = "text" | "date" | "email" | "tel" | "checkbox" | "signature";

export interface FormField {
  /** Stable id derived from the block index. */
  id: string;
  /** Index of the source block inside template.blocks. */
  blockIndex: number;
  type: FieldType;
  label: string;
  required: boolean;
  /** Greyed example shown in the live preview before the user types. */
  example: string;
  /** Section heading the field belongs to. */
  group: string;
}

export type FormValues = Record<string, string | boolean>;

const has = (s: string, re: RegExp) => re.test(s);

const DATE_RE = /\bdate\b|date of birth|expiry|dd\/mm/i;
const EMAIL_RE = /e-?mail/i;
const PHONE_RE = /phone|telephone|mobile|contact number/i;
const NAME_RE = /\bname\b/i;

function typeFor(label: string): FieldType {
  if (has(label, EMAIL_RE)) return "email";
  if (has(label, PHONE_RE)) return "tel";
  if (has(label, DATE_RE) && !has(label, /details|notes|reason/i)) return "date";
  return "text";
}

function exampleFor(type: FieldType, label: string): string {
  if (type === "date") return has(label, /birth/i) ? "1988-04-12" : new Date().toISOString().slice(0, 10);
  if (type === "email") return "jane.smith@example.com";
  if (type === "tel") return "+1 555 0134";
  if (has(label, /number/i)) return "0000 0000";
  if (has(label, NAME_RE)) return "Jane A. Smith";
  if (has(label, /address/i)) return "24 Oakfield Road, Springfield";
  if (has(label, /relationship/i)) return "Mother";
  return "—";
}

/**
 * Derives an interactive field list from a template's block definition.
 * Required set: every signature, the first date, the first person-name field,
 * and any printed-name field directly attached to a signature.
 */
export function deriveFields(tpl: ConsentTemplate): FormField[] {
  const blocks = tpl.blocks as Block[];
  const fields: FormField[] = [];
  let group = "Details";
  let dateTaken = false;
  let nameTaken = false;

  blocks.forEach((b, i) => {
    if (b.t === "h") {
      group = b.text;
      return;
    }
    if (b.t === "p") return;

    const id = `b${i}`;
    if (b.t === "check") {
      fields.push({
        id,
        blockIndex: i,
        type: "checkbox",
        label: b.text,
        required: false,
        example: "",
        group,
      });
      return;
    }
    if (b.t === "sig") {
      fields.push({
        id,
        blockIndex: i,
        type: "signature",
        label: b.label,
        required: true,
        example: "Jane A. Smith",
        group,
      });
      // Signature date is always required alongside the signature.
      fields.push({
        id: `${id}-date`,
        blockIndex: i,
        type: "date",
        label: `${b.label} — date`,
        required: true,
        example: new Date().toISOString().slice(0, 10),
        group,
      });
      dateTaken = true;
      return;
    }

    const type = typeFor(b.label);
    const isPersonName =
      has(b.label, NAME_RE) && !has(b.label, /vaccine|product|procedure|operation|clinic|school/i);
    let required = false;
    if (isPersonName && !nameTaken) {
      required = true;
      nameTaken = true;
    }
    if (type === "date" && !dateTaken && !has(b.label, /birth|expiry/i)) {
      required = true;
      dateTaken = true;
    }
    fields.push({
      id,
      blockIndex: i,
      type,
      label: b.label,
      required,
      example: exampleFor(type, b.label),
      group,
    });
  });

  return fields;
}

export function missingRequired(fields: FormField[], values: FormValues): FormField[] {
  return fields.filter((f) => f.required && !String(values[f.id] ?? "").trim());
}

export function hasAnyValue(values: FormValues): boolean {
  return Object.values(values).some((v) => (typeof v === "boolean" ? v : String(v ?? "").trim() !== ""));
}
