var halfPi = Math.PI / 2,
    quarterPi = halfPi / 2;

export function sinIn(t) {
  return (t = +t) === 1 ? 1 : 2 * Math.sin(t * quarterPi) ** 2;
}

export function sinOut(t) {
  return Math.sin(t * halfPi);
}

export function sinInOut(t) {
  return Math.sin(t * halfPi) ** 2;
}
