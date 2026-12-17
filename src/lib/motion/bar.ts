/**
 * The navigation bar during a page change. It rides above the wave: the labels roll
 * as the wave passes behind them, dark over the bright sheet and ivory over the dark one.
 */
export interface Ride {
  /** Call as the wave starts up the screen. */
  up(): void;
  /** Call as the wave starts to leave. */
  away(): void;
  end(): void;
}

const ROLL = "cubic-bezier(0.3, 0.7, 0.2, 1)";

export function rideWave(): Ride {
  const html = document.documentElement;
  const bar = document.querySelector<HTMLElement>(".site-head");
  // The open menu has its own close button where the bar sits, so wait until it is covered.
  const raise = document.querySelector(".site-menu") ? 520 : 290;
  const timers: ReturnType<typeof setTimeout>[] = [];
  const at = (ms: number, run: () => void) => timers.push(setTimeout(run, ms));
  const set = (state: string) => void (html.dataset.wave = state);

  return {
    up() {
      at(raise, () => set("over"));
      at(Math.max(330, raise), () => set("bright"));
      at(Math.max(430, raise), () => {
        set("ink");
        bar?.querySelectorAll(".nav-link .roll > span").forEach((el, i) =>
          el.animate([{ transform: "none" }, { transform: "translateY(-100%)" }], { duration: 480, delay: i * 34, easing: ROLL, fill: "backwards" })
        );
        bar?.querySelectorAll(".icon-btn").forEach((el, i) =>
          el.animate([{ transform: "none" }, { transform: "scale(0.72)", offset: 0.4 }, { transform: "none" }], { duration: 520, delay: 90 + i * 60, easing: ROLL })
        );
      });
    },
    away() {
      at(530, () => set("bright"));
      at(640, () => set("over"));
    },
    end() {
      timers.forEach(clearTimeout);
      delete html.dataset.wave;
    },
  };
}
