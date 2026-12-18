export function circleIn(t) {
  const t2 = t * t;
  return t2 / (1 + Math.sqrt(1 - t2));
}

export function circleOut(t) {
  return Math.sqrt(t * (2 - t));
}

export function circleInOut(t) {
  return ((t *= 2) <= 1 ? circleIn(t) : Math.sqrt(1 - (t -= 2) * t) + 1) / 2;
}
