/** Periods in seconds. A single normalized clock drives both actors in a pair. */
export const durations = Object.freeze({
  idle: 3.6, walk: 2.4, jump: 1.15, peek: 2.2,
  squeeze: 2.6, fall: 2.4, shake: 0.8, visit: 4.4,
});
export type Action = keyof typeof durations;

/** Screen coordinates about the soles. Distances in body heights, angles clockwise in radians.
 * Left and right always refer to screen sides. Foot lifts are positive upwards. */
export type Pose = {
  dx: number; dy: number; tilt: number; head: number; tail: number;
  leftArm: number; rightArm: number; leftLeg: number; rightLeg: number;
  liftL: number; liftR: number; sx: number; sy: number;
  look: number; blink: number; impact: number;
};

const rest: Pose = {
  dx: 0, dy: 0, tilt: 0, head: 0, tail: 0,
  leftArm: 0, rightArm: 0, leftLeg: 0, rightLeg: 0,
  liftL: 0, liftR: 0, sx: 1, sy: 1, look: 0, blink: 0, impact: 0,
};

function unit(x: number) {
  return Math.max(0, Math.min(1, x));
}

function ease(t: number, start: number, end: number) {
  const u = unit((t - start) / (end - start));
  return u * u * (3 - 2 * u);
}

function hold(t: number, a: number, b: number, c: number, d: number) {
  return ease(t, a, b) * (1 - ease(t, c, d));
}

function beat(t: number, start: number, peak: number, end: number) {
  return hold(t, start, peak, peak, end);
}

/** Start and stop with constant acceleration. Place alternating feet by distance
 * travelled so a longer crossing takes extra steps instead of longer slides. */
function stride(p: Pose, t: number, start: number, end: number, delta: number) {
  if (t <= start) return;
  if (t >= end) {
    p.dx += delta;
    return;
  }
  const u = (t - start) / (end - start);
  const ramp = 0.16;
  const x = (u < ramp ? u * u / (2 * ramp)
    : u > 1 - ramp ? 1 - ramp - (1 - u) ** 2 / (2 * ramp)
    : u - ramp / 2) / (1 - ramp);
  p.dx += x * delta;

  // Half steps leave both feet together at either end. The planted foot
  // stays at mark k while the free foot moves from k-1 to k+1.
  const steps = Math.max(1, Math.round(Math.abs(delta) / (Math.abs(delta) > 1 ? 0.21 : 0.17)));
  const q = steps * x;
  const k = Math.round(q);
  const prev = Math.max(0, k - 1);
  const next = Math.min(steps, k + 1);
  const f = (q - (k + prev) / 2) / ((next - prev) / 2);
  const planted = (k - q) * delta / steps;
  const swing = (prev + (next - prev) * ease(f, 0, 1) - q) * delta / steps;
  const leftFree = (k % 2 === 1) === (delta > 0);
  const lift = Math.sin(Math.PI * f) ** 2;
  const moving = hold(u, 0, ramp, 1 - ramp, 1);
  // Limit inward rotation at the ankles to keep the shoes apart.
  const leg = (offset: number) => -Math.asin(Math.max(-0.78, Math.min(0.78, offset / 0.17)));
  p.leftLeg += leg(Math.min(0.052, leftFree ? swing : planted));
  p.rightLeg += leg(Math.max(-0.052, leftFree ? planted : swing));
  p.liftL += leftFree ? 0.045 * lift : 0;
  p.liftR += leftFree ? 0 : 0.045 * lift;
  p.leftArm -= 0.65 * p.leftLeg;
  p.rightArm -= 0.65 * p.rightLeg;
  p.tilt += Math.sign(delta) * 0.043 * moving;
  p.head -= 0.022 * moving * Math.sign(delta) + 0.019 * lift;
  p.tail += 0.13 * Math.sin(q * Math.PI);
}

/** Project the two soles through the leg and torso rotations before choosing
 * the supporting foot. Leave a short airborne phase on longer running steps. */
function groundFeet(p: Pose) {
  const hip = 0.062 * Math.sin(p.tilt);
  const base = Math.cos(p.tilt);
  const left = -hip + 0.17 * (Math.cos(p.tilt + p.leftLeg) - base) - p.liftL;
  const right = hip + 0.17 * (Math.cos(p.tilt + p.rightLeg) - base) - p.liftR;
  p.dy -= Math.max(-0.022, left, right);
}

/** For squeeze and visit use the same direction (initiator to neighbour),
 * distance (centre spacing), and progress for both actors. */
export function pose(action: Action, progress: number, direction: 1 | -1 = 1,
  distance: number = 1.5, receiver: boolean = false): Pose {
  const p = { ...rest };
  const t = progress;
  if (!(t > 0 && t < 1) || (receiver && action !== 'visit' && action !== 'squeeze')) return p;
  const gap = Number.isFinite(distance) ? Math.max(0.8, distance) : 1.5;

  switch (action) {
    case 'idle': {
      const wave = Math.sin(t * 2 * Math.PI);
      p.sy += 0.014 * wave;
      p.head = 0.022 * wave;
      p.leftArm = 0.038 * wave;
      p.rightArm = -0.038 * wave;
      p.tail = 0.12 * wave;
      p.blink = beat(t, 0.64, 0.66, 0.69);
      break;
    }
    case 'walk':
      stride(p, t, 0.03, 0.43, 0.43);
      stride(p, t, 0.56, 0.97, -0.43);
      p.look = 0.8 * (hold(t, 0, 0.08, 0.41, 0.51) - hold(t, 0.5, 0.56, 0.91, 1));
      p.blink = beat(t, 0.45, 0.48, 0.52);
      break;
    case 'jump': {
      const load = beat(t, 0, 0.14, 0.22);
      const flight = unit((t - 0.22) / 0.48);
      const arc = 4 * flight * (1 - flight);
      const land = beat(t, 0.70, 0.76, 0.88);
      const push = beat(t, 0.16, 0.23, 0.34) + 0.6 * beat(t, 0.8, 0.88, 1);
      p.dy = -0.185 * arc;
      p.sy += 0.045 * push - 0.11 * (load + land);
      p.sx += 0.067 * (load + land) - 0.025 * push;
      p.head = 0.07 * (load + land) - 0.085 * arc;
      p.leftArm = 0.92 * hold(t, 0.14, 0.35, 0.53, 0.8);
      p.rightArm = -p.leftArm;
      p.leftLeg = 0.34 * arc;
      p.rightLeg = -0.19 * arc;
      p.liftL = 0.038 * arc;
      p.liftR = 0.018 * arc;
      p.tail = -0.22 * arc + 0.16 * land;
      p.blink = beat(t, 0.66, 0.72, 0.8);
      p.impact = beat(t, 0.67, 0.70, 0.82);
      break;
    }
    case 'peek': {
      stride(p, t, 0.04, 0.31, 0.47);
      stride(p, t, 0.71, 0.97, -0.47);
      const lean = hold(t, 0.23, 0.41, 0.61, 0.75);
      p.tilt += 0.15 * lean;
      p.head += 0.21 * lean - 0.07 * beat(t, 0.44, 0.53, 0.64);
      p.rightArm -= 0.65 * lean;
      p.liftL += 0.035 * lean;
      p.look = hold(t, 0, 0.09, 0.64, 0.79);
      p.blink = beat(t, 0.55, 0.58, 0.62);
      break;
    }
    case 'squeeze': {
      const press = beat(t, 0.4, 0.46, 0.52);
      p.impact = beat(t, 0.381, 0.413, 0.485);
      p.sx -= 0.09 * press;
      p.sy += 0.035 * press;
      if (receiver) {
        stride(p, t, 0.4, 0.5, 0.17);
        stride(p, t, 0.64, 0.84, -0.17);
        const recoil = beat(t, 0.4, 0.49, 0.64);
        p.tilt += 0.12 * recoil;
        p.leftArm += 0.72 * recoil;
        p.rightArm -= 0.41 * recoil;
        p.look = -hold(t, 0.27, 0.4, 0.74, 0.97);
        p.blink = beat(t, 0.4, 0.45, 0.54);
      } else {
        stride(p, t, 0.045, 0.4, gap - 0.6);
        stride(p, t, 0.59, 0.98, 0.6 - gap);
        p.dx += 0.17 * hold(t, 0.4, 0.5, 0.5, 0.6) + 0.04 * press;
        p.dy -= 0.063 * beat(t, 0.48, 0.54, 0.6);
        p.tilt += 0.09 * hold(t, 0.32, 0.4, 0.47, 0.56);
        p.rightArm -= 0.54 * hold(t, 0.29, 0.39, 0.48, 0.57);
        p.look = hold(t, 0, 0.08, 0.51, 0.63) - hold(t, 0.63, 0.7, 0.92, 1);
      }
      p.head -= 0.12 * press;
      break;
    }
    case 'fall': {
      const trip = beat(t, 0, 0.16, 0.37);
      const down = hold(t, 0.15, 0.4, 0.7, 0.91);
      const rebound = beat(t, 0.4, 0.455, 0.53);
      const struggle = beat(t, 0.55, 0.63, 0.7);
      const recover = beat(t, 0.84, 0.92, 1);
      p.dx = 0.08 * trip - 0.22 * down;
      p.tilt = 1.36 * down - 0.14 * rebound - 0.23 * struggle - 0.08 * recover;
      // Rotate about the soles, then raise the root by the lowest projected
      // point among the shoe, elbow and outer lock of hair.
      const sin = Math.abs(Math.sin(p.tilt));
      const cos = Math.cos(p.tilt);
      p.dy = -Math.max(0.12 * sin, 0.23 * sin - 0.18 * cos, 0.37 * sin - 0.35 * cos)
        - 0.02 * rebound;
      p.head = -0.12 * trip - 0.17 * struggle + 0.14 * recover;
      p.leftArm = 0.66 * trip + 0.33 * struggle;
      p.rightArm = -0.89 * beat(t, 0.1, 0.32, 0.48) - 0.37 * struggle;
      p.leftLeg = 0.38 * trip + 0.3 * struggle;
      p.liftL = 0.04 * trip;
      p.tail = 0.19 * trip - 0.27 * down;
      p.blink = hold(t, 0.31, 0.39, 0.5, 0.58);
      p.impact = beat(t, 0.37, 0.4, 0.51);
      break;
    }
    case 'shake': {
      const decay = ease(t, 0, 0.055) * Math.exp(-3.3 * t) * (1 - t);
      const wave = decay * Math.sin(10 * Math.PI * t);
      p.dx = 0.045 * wave;
      p.tilt = 0.036 * wave;
      p.head = -0.11 * wave;
      p.leftArm = 0.3 * decay + 0.12 * wave;
      p.rightArm = -0.3 * decay + 0.12 * wave;
      p.tail = -0.25 * wave;
      p.blink = beat(t, 0.02, 0.15, 0.33);
      break;
    }
    case 'visit': {
      const wave = hold(t, 0.36, 0.42, 0.55, 0.63);
      const nod = beat(t, 0.42, 0.49, 0.56);
      if (receiver) {
        stride(p, t, 0.2, 0.33, 0.23);
        stride(p, t, 0.71, 0.89, -0.23);
        p.look = -hold(t, 0.13, 0.24, 0.81, 0.95);
        p.leftArm += wave * (0.85 + 0.22 * Math.sin(18 * Math.PI * t));
        p.head -= 0.09 * wave;
      } else {
        stride(p, t, 0.03, 0.365, gap - 0.37);
        stride(p, t, 0.635, 0.975, 0.37 - gap);
        p.look = hold(t, 0, 0.06, 0.57, 0.62) - hold(t, 0.62, 0.66, 0.93, 1);
        p.rightArm -= 0.68 * wave;
        p.tilt += 0.055 * nod;
        p.head += 0.08 * nod;
        p.sy -= 0.034 * nod;
        p.blink = beat(t, 0.47, 0.49, 0.52);
      }
      break;
    }
  }

  if (action === 'walk' || action === 'peek' || action === 'squeeze' || action === 'visit') {
    groundFeet(p);
  }
  // Reverse motion at the joints only. Never mirror the artwork.
  if (direction < 0) {
    p.dx *= -1;
    p.tilt *= -1;
    p.head *= -1;
    p.tail *= -1;
    p.look *= -1;
    [p.leftArm, p.rightArm] = [-p.rightArm, -p.leftArm];
    [p.leftLeg, p.rightLeg] = [-p.rightLeg, -p.leftLeg];
    [p.liftL, p.liftR] = [p.liftR, p.liftL];
  }
  return p;
}
