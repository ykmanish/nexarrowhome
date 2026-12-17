/**
 * The old design drew a column frame of hairlines over a sky photograph. The
 * board design has neither: these exports stay so older sections keep
 * compiling, and now render nothing or add no lines.
 */

/** Kept for compatibility: hairline colour classes, now unused. */
export const SKY_LINE = "";

/** No sky backdrop in the board design. */
export function SkyBackdrop() {
  return null;
}

/** No vertical frame lines in the board design. */
export function FrameLines() {
  return null;
}

/** Row separators: plain relative boxes now. */
export const ROW_LINE = "relative";
export const NIGHT_ROW_LINE = "relative";
