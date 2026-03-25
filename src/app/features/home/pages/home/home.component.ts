import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  template: `
    <!-- Full page wrapper — inherits bg-[#141b2c] from layout -->
    <section class="relative overflow-hidden">

      <!-- ── Background glow blobs ─────────────────────────────── -->
      <!-- Top-right purple blob -->
      <div
        class="pointer-events-none absolute rounded-full"
        style="
          width: 566px; height: 566px;
          left: calc(75% - 48px); top: -47px;
          background: rgba(106,107,204,0.16);
          filter: blur(100px);
        "
      ></div>
      <!-- Bottom-left purple blob -->
      <div
        class="pointer-events-none absolute rounded-full"
        style="
          width: 778px; height: 778px;
          left: -293px; bottom: 0;
          background: rgba(141,143,255,0.15);
          filter: blur(100px);
        "
      ></div>

      <!-- ── Hero text + CTA ────────────────────────────────────── -->
      <div class="relative z-10 flex flex-col items-center pt-[75px] pb-[40px] px-6 text-center">

        <!-- Heading -->
        <h1
          class="font-semibold text-white leading-tight max-w-[895px]"
          style="font-size: clamp(2.5rem, 4.5vw, 4rem);"
        >
          Build&nbsp;
          <span class="text-[#8d8fff]">Tailored Tour Plans&nbsp;</span>
          with AI
        </h1>

        <!-- Subtitle -->
        <p
          class="mt-6 text-[#bfc5d1] font-normal leading-8 max-w-[647px]"
          style="font-size: 20px;"
        >
          Create tailored tour plans for Saudi destinations, including suggested
          attractions, daily structure, and operational checklists
        </p>

        <!-- CTA Button -->
        <div class="mt-10">
          <button
            type="button"
            class="inline-flex items-center gap-4 px-6 rounded-lg text-white font-semibold transition-opacity hover:opacity-90 active:opacity-80"
            style="
              background: #00bc7d;
              height: 64px;
              font-size: 22px;
              line-height: 32px;
              box-shadow: 0 4px 30px 2px rgba(141, 143, 255, 0.5);
            "
          >
            Start Tour Planning
            <img
              src="assets/images/icon-arrow-right.svg"
              alt=""
              class="w-5 h-5 object-contain"
            />
          </button>
        </div>
      </div>

      <!-- ── Staggered destination photo gallery ────────────────── -->
      <div class="relative z-10 w-full max-w-[1280px] mx-auto px-8 flex items-center gap-3">

        <!-- outer-left (dest-4) — shortest -->
        <div class="flex-1 rounded-2xl overflow-hidden shrink-0" style="height: 228px;">
          <img src="assets/images/dest-4.jpg" alt="Saudi destination" class="w-full h-full object-cover" />
        </div>

        <!-- inner-left (dest-2) — medium -->
        <div class="flex-1 rounded-2xl overflow-hidden shrink-0" style="height: 314px;">
          <img src="assets/images/dest-2.jpg" alt="Saudi destination" class="w-full h-full object-cover" />
        </div>

        <!-- CENTER (dest-1) — tallest & widest -->
        <div class="flex-[1.7] rounded-2xl overflow-hidden shrink-0" style="height: 374px;">
          <img src="assets/images/dest-1.jpg" alt="Al-Ula Saudi Arabia" class="w-full h-full object-cover" />
        </div>

        <!-- inner-right (dest-3) — medium -->
        <div class="flex-1 rounded-2xl overflow-hidden shrink-0" style="height: 314px;">
          <img src="assets/images/dest-3.jpg" alt="Saudi destination" class="w-full h-full object-cover" />
        </div>

        <!-- outer-right (dest-5) — shortest -->
        <div class="flex-1 rounded-2xl overflow-hidden shrink-0" style="height: 228px;">
          <img src="assets/images/dest-5.jpg" alt="Saudi destination" class="w-full h-full object-cover" />
        </div>

      </div>

      <!-- spacer so content sits above footer -->
      <div class="h-12"></div>
    </section>
  `,
})
export class HomeComponent {}
