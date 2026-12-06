// Select Background, a Safelight extension (GPL-3.0-or-later).
//
// A one-click mask component in Masking for everything but the photo's main
// subject, found on the person's computer by a model Safelight runs once per
// photo, for this extension and Select Subject alike. Safelight gives the
// component its Edge and Feather, the model's download and what its panel says
// (api.imageModels.registerMaskKind); this extension names the model and the
// kind.

import type { SafelightAPI } from "./safelight";
import { KIND } from "./kind";

let stop: (() => void) | null = null;

export function activate(api: Pick<SafelightAPI, "imageModels">): void {
  stop = api.imageModels.registerMaskKind(KIND);
}

export function deactivate(): void {
  stop?.();
  stop = null;
}
