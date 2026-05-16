<template>
  <div class="mobileWelcome" style="position: absolute; perspective: 100vh; transform-style: preserve-3d; height: 100vh; width: 100vw">
    <div class="bgContainer" style="backface-visibility: hidden; contain: layout paint; position: absolute; inset: -3vh -3vw; width: calc(106vw); height: calc(106vh); overflow: hidden; transform: translateZ(-2vh); pointer-events: none; transform-style: preserve-3d">
      <!-- Back gate layer + anchored title text -->
      <div :style="parallaxLayerStyle(0.18, 1.08)" style="transform-style: preserve-3d">
        <img src="/public/0-gate.png" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; user-select: none; -webkit-user-drag: none" />

        <div style="position: absolute; color: #ffffff; font-size: 12vw; font-family: font9; left: 10%; bottom: 77vh; white-space: nowrap; user-select: none">ARKNIGHTS ONLY_</div>
      </div>

      <!-- Field layer -->
      <div :style="parallaxLayerStyle(0.32, 1.09)">
        <img src="/public/1-field.png" style="filter: brightness(37%); position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; user-select: none; -webkit-user-drag: none" />
      </div>

      <!-- Snow layer: inserted between field and ship -->
      <div :style="parallaxLayerStyle(0.45, 1.1)">
        <canvas ref="snowCanvas" style="position: absolute; inset: 0; width: 100%; height: 100%; display: block; filter: blur(1px); opacity: 0.9; mix-blend-mode: screen"></canvas>
      </div>
    </div>
    <div style="position: absolute; font-family: font14; left: 0%; color: rgb(33, 150, 243); font-size: 10vw; mix-blend-mode: screen; transform: rotateY(-2deg) translateX(-1vw); /* background: red; */ height: 30vw; width: 68vw; filter: drop-shadow(30px 10px 4px #4444dd)">
      <div style="position: absolute; left: 2%; top: 2%">{{ msLeftUntilSep5 }}</div>
      <div style="position: absolute; right: 37%; top: 36%; font-family: font10; font-size: 5vw">05, Sept</div>
    </div>
    <div style="position: absolute; bottom: 45vh; width: 33vh; height: 22vh; right: -5%"><mainMenu /></div>
  </div>
</template>

<script>
import { mapActions, mapState } from "pinia";
import { setTourist, useUserStore } from "../stores/store";

import horizontalttl from "../components/horizontalttl.vue";
import mainMenu from "../components/mainMenu.vue";
import gem from "../components/gem.vue";

export default {
  components: {
    horizontalttl,
    gem,
    mainMenu,
  },

  data() {
    return {
      isDetailed: false,
      isExplored: false,

      // Countdown state
      nowMs: Date.now(),
      countdownIntervalId: null,

      // Parallax state
      parallax: {
        x: 0,
        y: 0,
        targetX: 0,
        targetY: 0,
        raf: null,
      },
    };
  },

  computed: {
    ...mapState(useUserStore, ["stateDump", "isTourist"]),

    sep5TargetMs() {
      return new Date(2026, 8, 5, 0, 0, 0, 0).getTime();
    },

    rawMsLeftUntilSep5() {
      return Math.max(0, this.sep5TargetMs - this.nowMs);
    },

    msLeftUntilSep5() {
      return Math.floor(this.rawMsLeftUntilSep5 / 100);
    },

    daysLeftUntilSep5() {
      const msPerDay = 1000 * 60 * 60 * 24;
      return Math.ceil(this.rawMsLeftUntilSep5 / msPerDay);
    },

    countdownUntilSep5() {
      const total = this.rawMsLeftUntilSep5;

      const days = Math.floor(total / (1000 * 60 * 60 * 24));
      const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((total / (1000 * 60)) % 60);
      const seconds = Math.floor((total / 1000) % 60);
      const tenths = Math.floor((total % 1000) / 100);

      return `${days}d ` + `${String(hours).padStart(2, "0")}h ` + `${String(minutes).padStart(2, "0")}m ` + `${String(seconds).padStart(2, "0")}s ` + `${tenths}`;
    },
  },

  methods: {
    ...mapActions(useUserStore, ["setLoading", "setunLoading", "setConfirm", "setTourist"]),

    updateCountdown() {
      this.nowMs = Date.now();

      if (this.rawMsLeftUntilSep5 <= 0 && this.countdownIntervalId !== null) {
        clearInterval(this.countdownIntervalId);
        this.countdownIntervalId = null;
      }
    },

    handleGlobalPointerMove(event) {
      this.handleParallaxPointer(event);
      this.handleSnowPointer(event);
    },

    handleParallaxPointer(event) {
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;

      const normalizedX = (event.clientX / vw - 0.5) * 2;
      const normalizedY = (event.clientY / vh - 0.5) * 2;

      const maxShiftX = 34;
      const maxShiftY = 22;

      this.parallax.targetX = -normalizedX * maxShiftX;
      this.parallax.targetY = -normalizedY * maxShiftY;

      this.startParallaxAnimation();
    },

    resetParallax() {
      this.parallax.targetX = 0;
      this.parallax.targetY = 0;
      this.startParallaxAnimation();
    },

    startParallaxAnimation() {
      if (this.parallax.raf !== null) return;

      this.parallax.raf = requestAnimationFrame(() => {
        this.animateParallax();
      });
    },

    animateParallax() {
      const smoothing = 0.085;

      this.parallax.x += (this.parallax.targetX - this.parallax.x) * smoothing;
      this.parallax.y += (this.parallax.targetY - this.parallax.y) * smoothing;

      const dx = Math.abs(this.parallax.targetX - this.parallax.x);
      const dy = Math.abs(this.parallax.targetY - this.parallax.y);

      if (dx > 0.02 || dy > 0.02) {
        this.parallax.raf = requestAnimationFrame(() => {
          this.animateParallax();
        });
      } else {
        this.parallax.x = this.parallax.targetX;
        this.parallax.y = this.parallax.targetY;
        this.parallax.raf = null;
      }
    },

    parallaxLayerStyle(depth = 1, scale = 1.08) {
      const x = this.parallax.x * depth;
      const y = this.parallax.y * depth;

      return {
        position: "absolute",
        left: "50%",
        top: "50%",
        width: "124vw",
        height: "124vh",
        overflow: "hidden",
        transformOrigin: "center center",
        willChange: "transform",
        transform: `translate3d(calc(-50% + ${x}px), calc(-50% + ${y}px), 0) scale(${scale})`,
      };
    },

    initSnow() {
      const canvas = this.$refs.snowCanvas;
      if (!canvas) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      this.snowEngine = {
        canvas,
        ctx,
        width: 0,
        height: 0,
        dpr: 1,
        flakes: [],
        mouse: {
          x: null,
          y: null,
        },
        raf: null,
      };

      this.resizeSnowCanvas();

      this.createSnowflakes(120, 1);
      this.createSnowflakes(70, 2);
      this.createSnowflakes(35, 3);

      this.animateSnow();
    },

    resizeSnowCanvas() {
      if (!this.snowEngine) return;

      const snow = this.snowEngine;
      const canvas = snow.canvas;
      const ctx = snow.ctx;

      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      snow.width = rect.width;
      snow.height = rect.height;
      snow.dpr = dpr;

      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    },

    makeSnowflake(layer = 1, distributeOnScreen = true) {
      const flake = {
        x: 0,
        y: 0,
        radius: 1,
        speedX: 0,
        speedY: 1,
        opacity: 1,
        layer,
        phase: Math.random() * Math.PI * 2,
        sway: Math.random() * 0.55 + 0.25,
      };

      return this.resetSnowflake(flake, layer, distributeOnScreen);
    },

    resetSnowflake(flake, layer = flake.layer, distributeOnScreen = false) {
      const snow = this.snowEngine;
      if (!snow) return flake;

      flake.layer = layer;
      flake.x = Math.random() * snow.width;

      if (distributeOnScreen) {
        flake.y = Math.random() * snow.height;
      } else {
        flake.y = Math.random() * -snow.height * 0.25 - 10;
      }

      flake.radius = Math.random() * (2 / layer) + 1;
      flake.speedY = Math.random() * 1.5 * layer + 0.5;
      flake.speedX = Math.random() * 0.6 - 0.3;
      flake.opacity = Math.random() * 0.5 + 0.5;
      flake.phase = Math.random() * Math.PI * 2;
      flake.sway = Math.random() * 0.55 + 0.25;

      return flake;
    },

    createSnowflakes(count, layer = 1) {
      if (!this.snowEngine) return;

      for (let i = 0; i < count; i++) {
        this.snowEngine.flakes.push(this.makeSnowflake(layer, true));
      }
    },

    handleSnowPointer(event) {
      if (!this.snowEngine) return;

      const canvas = this.snowEngine.canvas;
      const rect = canvas.getBoundingClientRect();

      this.snowEngine.mouse.x = event.clientX - rect.left;
      this.snowEngine.mouse.y = event.clientY - rect.top;
    },

    resetSnowPointer() {
      if (!this.snowEngine) return;

      this.snowEngine.mouse.x = null;
      this.snowEngine.mouse.y = null;
    },

    updateSnowflake(flake) {
      const snow = this.snowEngine;
      if (!snow) return;

      flake.y += flake.speedY;
      flake.x += flake.speedX + Math.sin(flake.y * 0.01 + flake.phase) * flake.sway;

      if (snow.mouse.x !== null && snow.mouse.y !== null) {
        const dx = snow.mouse.x - flake.x;
        const dy = snow.mouse.y - flake.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 200) {
          const force = (1 - dist / 200) * 0.15;
          const angle = Math.atan2(dy, dx) + Math.PI / 2;

          flake.x += Math.cos(angle) * force * 15;
          flake.y += Math.sin(angle) * force * 15;
        }
      }

      if (flake.y > snow.height + 20) {
        this.resetSnowflake(flake, flake.layer, false);
      }

      if (flake.x > snow.width + 20) {
        flake.x = -20;
      } else if (flake.x < -20) {
        flake.x = snow.width + 20;
      }
    },

    drawSnowflake(flake) {
      const snow = this.snowEngine;
      if (!snow) return;

      const ctx = snow.ctx;

      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
      ctx.fill();
    },

    animateSnow() {
      const snow = this.snowEngine;
      if (!snow) return;

      const ctx = snow.ctx;

      ctx.clearRect(0, 0, snow.width, snow.height);

      for (const flake of snow.flakes) {
        this.updateSnowflake(flake);
        this.drawSnowflake(flake);
      }

      snow.raf = requestAnimationFrame(() => {
        this.animateSnow();
      });
    },

    stopSnow() {
      if (!this.snowEngine) return;

      if (this.snowEngine.raf !== null) {
        cancelAnimationFrame(this.snowEngine.raf);
        this.snowEngine.raf = null;
      }
    },

    resetAllPointerEffects() {
      this.resetParallax();
      this.resetSnowPointer();
    },
  },

  mounted() {
    this.updateCountdown();

    this.countdownIntervalId = setInterval(() => {
      this.updateCountdown();
    }, 100);

    this.initSnow();

    window.addEventListener("pointermove", this.handleGlobalPointerMove, {
      passive: true,
    });

    window.addEventListener("resize", this.resizeSnowCanvas, {
      passive: true,
    });

    window.addEventListener("mouseleave", this.resetAllPointerEffects);
    window.addEventListener("blur", this.resetAllPointerEffects);
  },

  beforeUnmount() {
    if (this.countdownIntervalId !== null) {
      clearInterval(this.countdownIntervalId);
      this.countdownIntervalId = null;
    }

    window.removeEventListener("pointermove", this.handleGlobalPointerMove);
    window.removeEventListener("resize", this.resizeSnowCanvas);
    window.removeEventListener("mouseleave", this.resetAllPointerEffects);
    window.removeEventListener("blur", this.resetAllPointerEffects);

    if (this.parallax.raf !== null) {
      cancelAnimationFrame(this.parallax.raf);
      this.parallax.raf = null;
    }

    this.stopSnow();
  },
};
</script>


<style>
@keyframes comingSoonBlink {
  0% {
    opacity: 1;
  }

  50% {
    opacity: 0;
  }

  100% {
    opacity: 1;
  }
}
</style>
