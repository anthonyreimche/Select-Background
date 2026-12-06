// Select Background, a Safelight extension (GPL-3.0-or-later).
// The kind of mask component this extension adds: everything but the subject
// Select Subject finds, from the same model and the same finding.

import type { ModelMaskKind } from "./safelight";
import { MODEL } from "./model";

export const KIND = {
  name: "background",
  label: "Select Background",
  icon: "◎",
  model: MODEL,
  finds: "subject",
  invert: true,
} as const satisfies ModelMaskKind;
