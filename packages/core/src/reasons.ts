/** Motivos que o público e o autor veem. O texto fica nas traduções. */
export const REASONS = [
  "incomplete",
  "no_credit",
  "broken_link",
  "wrong_category",
  "duplicate",
  "game_files",
  "port_or_launcher",
  "paid",
  "sexual",
  "malware",
  "copyright",
  "creator_request",
  "illegal",
  "spam",
  "harassment",
  "personal_data",
  "mistake",
  "counter_notice",
] as const;
export type Reason = (typeof REASONS)[number];
