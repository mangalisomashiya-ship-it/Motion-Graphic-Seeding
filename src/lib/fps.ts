// Matches the DaVinci Resolve timeline frame rate (editing_workflow.md Phase 1.1 — Master
// Settings: Timeline frame rate: 24). Single source of truth so every composition's `fps`
// prop in Root.tsx and its own internal frame-duration math never drift apart.
export const FPS = 24;

// Converts a frame count that was originally authored assuming 30fps (this project's
// starting rate, before the switch to match DaVinci) into the equivalent frame count at
// the current FPS, preserving real-world timing. Wrap a legacy frame-literal constant in
// this rather than hand-rescaling it, so a future FPS change doesn't require re-deriving
// every number by hand again.
export const framesAt30fps = (frames: number) => Math.round((frames * FPS) / 30);
