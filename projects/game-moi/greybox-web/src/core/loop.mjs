// Bước cố định 1/50 giây, tách khỏi nhịp vẽ.
export const STEPS_PER_SECOND = 50;
export const DT = 1 / STEPS_PER_SECOND;
export const MAX_STEPS_PER_FRAME = 5;

// advance(giây thật đã trôi) chạy đủ số bước và trả về số bước đã chạy.
// alpha() là phần bước còn dư, dùng để nội suy khi vẽ.
export function createStepper(onStep, { dt = DT, maxSteps = MAX_STEPS_PER_FRAME } = {}) {
  let acc = 0;
  return {
    advance(seconds) {
      // Trình duyệt treo hoặc tab bị ẩn thì bỏ phần dồn quá mức, không chạy bù.
      acc += Math.min(Math.max(seconds, 0), dt * maxSteps);
      let ran = 0;
      while (acc >= dt - 1e-9 && ran < maxSteps) {
        acc -= dt;
        ran++;
        onStep();
      }
      if (ran === maxSteps && acc >= dt) acc = 0;
      return ran;
    },
    alpha: () => Math.min(1, Math.max(0, acc / dt)),
    reset() { acc = 0; },
  };
}

// Đứng mô phỏng (ctx.debug.paused): không đưa thời gian vào vòng bước nên bay lại không bị dồn.
export function advanceSim(stepper, seconds, paused, discard) {
  if (paused) { discard?.(); return; }
  stepper.advance(seconds);
}
