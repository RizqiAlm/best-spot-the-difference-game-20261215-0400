// Difference engine: builds the right-hand twin by mutating prop data, and
// answers "did this click find one?" for either panel. A difference knows
// where it sits on the left and where it sits on the right, so a fair click
// on either picture counts.

import { propRadius } from './props.js';

export function buildTwins(scene, diffCount) {
  const diffs = scene.diffs.slice(0, Math.min(diffCount, scene.diffs.length));
  const byId = new Map(scene.props.filter((p) => p.id).map((p) => [p.id, p]));
  const rightProps = scene.props.map((p) => ({ ...p }));
  const rightById = new Map(rightProps.filter((p) => p.id).map((p) => [p.id, p]));

  const spots = diffs.map((diff) => {
    const original = byId.get(diff.id);
    const twin = rightById.get(diff.id);
    const spot = {
      ...diff,
      left: { x: original.x, y: original.y },
      right: { x: original.x, y: original.y },
      radius: Math.max(30, propRadius(original) * 0.92),
      found: false,
    };
    if (diff.kind === 'remove') {
      twin.hidden = true;
    } else if (diff.kind === 'color') {
      if ('c' in diff) twin.c = diff.c;
      if ('c2' in diff) twin.c2 = diff.c2;
    } else if (diff.kind === 'shift') {
      twin.x += diff.dx;
      twin.y += diff.dy;
      spot.right = { x: twin.x, y: twin.y };
      spot.left = { x: (original.x + twin.x) / 2, y: (original.y + twin.y) / 2 };
      spot.right = spot.left;
      spot.radius = Math.max(spot.radius, Math.hypot(diff.dx, diff.dy) / 2 + 26);
    } else if (diff.kind === 'flip') {
      twin.flip = !twin.flip;
    } else if (diff.kind === 'text') {
      twin.text = diff.text;
    } else if (diff.kind === 'count') {
      twin.n = diff.n;
    }
    return spot;
  });

  return { leftProps: scene.props, rightProps, spots };
}

export function spotAt(spots, panel, x, y) {
  let best = null;
  let bestDist = Infinity;
  for (const spot of spots) {
    if (spot.found) continue;
    const centre = panel === 'left' ? spot.left : spot.right;
    const dist = Math.hypot(x - centre.x, y - centre.y);
    if (dist <= spot.radius && dist < bestDist) {
      best = spot;
      bestDist = dist;
    }
  }
  return best;
}
