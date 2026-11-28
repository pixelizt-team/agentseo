// The kinds of files the team can upload for a client.
export const UPLOAD_KINDS = [
  { value: "keyword_sheet", label: "Keyword mapping sheet (.xlsx / .csv)" },
  { value: "client_doc", label: "Client document (PDF / DOCX)" },
  { value: "whatsapp", label: "WhatsApp chat export (.txt)" },
  { value: "image", label: "Image / photo" },
  { value: "wireframe", label: "Wireframe or design (SVG / PNG)" },
  { value: "other", label: "Other" },
] as const;

export type UploadKind = (typeof UPLOAD_KINDS)[number]["value"];

export function kindLabel(kind: string) {
  return UPLOAD_KINDS.find((k) => k.value === kind)?.label ?? kind;
}

export function formatBytes(bytes: number | null) {
  if (!bytes) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}
