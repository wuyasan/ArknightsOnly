<template>
  <div
    class="welcome"
    @click="
      isDetailed = false;
      setTourist(false);
    "
    style="position: absolute; perspective: 100vh; transform-style: preserve-3d; height: 100vh; width: 100vw"
  >
    <div class="bgContainer" style="backface-visibility: hidden; contain: layout paint; position: absolute; inset: -3vh -3vw; width: calc(106vw); height: calc(106vh); overflow: hidden; transform: translateZ(-2vh); pointer-events: none">
      <!-- Back gate layer + anchored title text -->
      <div :style="parallaxLayerStyle(0.18, 1.08)">
        <img src="/public/0-gate.png" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; user-select: none; -webkit-user-drag: none" />

        <div v-if="!isTourist" style="position: absolute; color: #ffffff; font-size: 12vw; font-family: font9; left: 10%; bottom: calc(69vh + 0.7vw); white-space: nowrap; user-select: none">ARKNIGHTS ONLY_</div>
      </div>

      <!-- Field layer -->
      <div :style="parallaxLayerStyle(0.32, 1.09)">
        <img src="/public/1-field.png" :style="{ filter: isTourist ? 'brightness(100%)' : 'brightness(37%)' }" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; user-select: none; -webkit-user-drag: none" />
      </div>

      <!-- Snow layer: inserted between field and ship -->
      <div :style="parallaxLayerStyle(0.45, 1.1)">
        <canvas ref="snowCanvas" style="position: absolute; inset: 0; width: 100%; height: 100%; display: block; filter: blur(1px); opacity: 0.9; mix-blend-mode: screen"></canvas>
      </div>

      <!-- Ship layer -->
      <div :style="parallaxLayerStyle(0.58, 1.1)">
        <img src="/public/2-ship.png" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; user-select: none; -webkit-user-drag: none" />
      </div>

      <!-- People/front layer -->
      <div :style="parallaxLayerStyle(0.88, 1.11)">
        <img src="/public/3-ppl.png" :style="{ filter: isTourist ? 'saturate(100%) brightness(1)' : 'saturate(59%) brightness(0.5)' }" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; user-select: none; -webkit-user-drag: none" />
      </div>

      <!-- Visual overlay layer -->
      <div :style="parallaxLayerStyle(0.68, 1.1)">
        <img src="/public/4-visual.png" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; user-select: none; -webkit-user-drag: none" />
      </div>
    </div>
    <div v-if="!isTourist" class="hud" style="mix-blend-mode: screen; height: 100vh; width: 70vh; transform-style: preserve-3d; transform: rotateY(5.4deg); z-index: 2; position: absolute">
      <div style="position: absolute; color: rgb(33, 150, 243); font-size: 2.6vh; font-family: font5; width: 27vh; top: 87%; filter: drop-shadow(rgb(19, 85, 135) 1vh 1vh 0.2vh); height: 19vh; overflow: hidden; mix-blend-mode: screen; left: 6%">
        <div style="position: absolute; right: 70.3%; top: 4.8%; font-size: 4.6vh; font-family: font1; text-align: right">
          {{ daysLeftUntilSep5 }}
        </div>
        <div style="position: absolute; left: 28%; top: 16%">DAYS</div>
        <div style="position: absolute; left: 4%; top: 32%; background: rgb(33, 150, 243); color: black; font-size: 2vh">COUNTDOWN</div>
      </div>
      <div
        class="expandDetail"
        @click.stop="
          isDetailed = !isDetailed;
          isExplored = true;
        "
        style="position: absolute; color: #2196f3; font-size: 2.6vh; font-family: font5; width: 15vh; left: 9%; top: 6%; height: 6vh; mix-blend-mode: screen;  cursor: pointer"
      >
        <div class="text" style="position: absolute; height: 100%; width: 100%; overflow: hidden">
          <div style="position: absolute; left: 11%; top: 35%; color: black; font-size: 2vh">CONNECTION</div>
          <div style="position: absolute; left: 23%; top: 60%; color: black; font-size: 2vh">ESTABLISHED _</div>
        </div>

        <gem v-if="!isExplored" style="position: absolute; height: 2vw; width: 2vw; margin: 0px; pointer-events: none; position: absolute; top: -50%" />
      </div>
    </div>
    <div v-if="!isTourist" class="main" style="top: -15vh; font-size: 14vh; left: calc(23vw - 23vh); position: absolute; width: 160vh; height: 100vh; transform-style: preserve-3d; transform: rotatey(3deg) rotatex(10deg); mix-blend-mode: screen">
      <div class="screenlines" style="position: absolute; width: 43vw; height: 0.1vh; top: 24vh; background: #ffffff40; overflow: hidden"></div>
      <div class="screenlines" style="position: absolute; width: 0.05vw; height: 83.1vh; top: 1vh; background: #ffffff47; left: 2vh; overflow: hidden"></div>
      <div class="fg" style="position: absolute; font-family: font13; color: rgb(33, 150, 243); font-size: 17vh; top: 35vh; left: -5vh; filter: blur(2vh)">{{ msLeftUntilSep5 }}</div>
      <div style="position: absolute; font-family: font1; font-size: 2vh; background: #2196f3; color: black; top: 72%; width: 8%; left: 5%">Sept 05</div>
      <div style="position: absolute; font-family: font1; font-size: 2vh; background: #2196f3; color: black; mix-blend-mode: screen; height: 2vh; width: 53vh; left: 5%; top: 77%">
        <div style="position: absolute; height: 100%; width: 28%; background: #ffffff78; top: 1%"></div>
        <div style="animation: 2s steps(1) 0s infinite normal none running comingSoonBlink; top: 99%; position: absolute; color: white">_</div>
      </div>
      <div class="fg" style="position: absolute; font-family: font13; color: rgb(33, 150, 243); font-size: 8.4vh; font-weight: 900; width: 114vh; height: 54vh; overflow: hidden; right: 65vh; top: 39%; left: 1%">
        <span style="filter: blur(0.3vh)">Co</span><span style="filter: blur(0.3vh)">mi</span><span style="filter: blur(0.2vh)">ng</span><span style="filter: blur(0.2vh)">&nbsp;S</span><span style="filter: blur(0.1vh)">oo</span><span style="filter: blur(0.1vh)">n</span>
        <div style="filter: blur(0.2vh); font-family: font14; position: absolute; left: 55%; top: 34%">{{ msLeftUntilSep5 }}</div>
      </div>
    </div>
    <div :style="{ right: isDetailed ? '34vw' : '32vw', opacity: isDetailed ? 1 : 0 }" class="main2" style="background: #ffffffe0; top: 34vh; font-size: 14vh; position: absolute; height: 37%; width: 85vh; overflow: hidden; mix-blend-mode: screen; transition: right 0.5s cubic-bezier(1, 0.02, 0.2, 1), opacity 0.5s cubic-bezier(1, 0.02, 0.2, 1)">
      <div class="fancybf" style="mix-blend-mode: screen">
        <div style="min-height: 100vh; width: 100%; background-color: #ffffff; background-image: linear-gradient(to right, #000000 3px, transparent 1px), linear-gradient(to bottom, #000000 3px, transparent 1px); background-size: 5px 5px"></div>
        <img src="/public/photo-1691314894350-eb34576b1564.avif" style="position: absolute; left: -242%; top: -95%; width: 385%; filter: contrast(943%) invert(100%) saturate(0) brightness(1); mix-blend-mode: multiply" />
      </div>
      <div class="" style="background: #2196f342; bottom: 0%; font-size: 10vh; right: 89%; position: absolute; width: 12%; height: 100%; color: #000000"></div>
      <div class="" style="background: #2196f3a1; bottom: 0%; font-size: 10vh; right: 93%; position: absolute; width: 12%; height: 100%; color: #000000"></div>
      <div class="" style="background: #2196f3; bottom: 0%; font-size: 10vh; right: 97%; position: absolute; width: 12%; height: 100%; color: #000000"></div>
      <pre class="" style="bottom: 56.6%; font-size: 0.5vh; left: 47%; position: absolute; width: 109%; height: 37%; color: #0000005e; font-family: font11">
[2623521.302875] systemd[1]: Detected virtualization amazon.
[2623521.302885] systemd[1]: Detected architecture x86-64.
[2623521.626495] systemd-journald[93051]: Received SIGTERM from PID 1 (systemd).
[2623521.626686] systemd[1]: Stopping systemd-journald.service - Journal Service...
[2623521.628128] systemd[1]: netplan-ovs-cleanup.service - OpenVSwitch configuration for cleanup was skipped because of an unmet condition check (ConditionFileIsExecutable=/usr/bin/ovs-vsctl).
[2623521.628696] systemd[1]: Stopping systemd-networkd.service - Network Configuration...
[2623521.631379] systemd[1]: Stopping systemd-resolved.service - Network Name Resolution...
[2623521.637035] systemd[1]: Stopping udisks2.service - Disk Manager...
[2623521.640260] systemd[1]: systemd-networkd.service: Deactivated successfully.
[2623521.640446] systemd[1]: Stopped systemd-networkd.service - Network Configuration.
[2623521.640539] systemd[1]: systemd-networkd.service: Consumed 20.850s CPU time, 2.5M memory peak, 0B memory swap peak.
[2623521.641605] systemd[1]: systemd-resolved.service: Deactivated successfully.
[2623521.641875] systemd[1]: Stopped systemd-resolved.service - Network Name Resolution.
[2623521.641912] systemd[1]: systemd-resolved.service: Consumed 2.353s CPU time, 3.2M memory peak, 0B memory swap peak.
[2623521.651967] systemd[1]: Starting systemd-resolved.service - Network Name Resolution...
[2623521.652282] systemd[1]: Stopping systemd-udevd.service - Rule-based Manager for Device Events and Files...
[2623521.653866] systemd[1]: systemd-journald.service: Deactivated successfully.
[2623521.654109] systemd[1]: Stopped systemd-journald.service - Journal Service.
[2623521.654170] systemd[1]: systemd-journald.service: Consumed 10.663s CPU time, 13.9M memory peak, 0B memory swap peak.
[2623521.654789] systemd[1]: udisks2.service: Deactivated successfully.
[2623521.654984] systemd[1]: Stopped udisks2.service - Disk Manager.
[2623521.655027] systemd[1]: udisks2.service: Consumed 10.383s CPU time, 3.2M memory peak, 0B memory swap peak.
[2623521.665003] systemd[1]: Starting systemd-journald.service - Journal Service...
[2623521.666956] systemd[1]: Starting udisks2.service - Disk Manager...
[2623521.669386] systemd[1]: systemd-udevd.service: Deactivated successfully.
[2623521.671803] systemd[1]: Stopped systemd-udevd.service - Rule-based Manager for Device Events and Files.
[2623521.671877] systemd[1]: systemd-udevd.service: Consumed 1.044s CPU time, 8.6M memory peak, 0B memory swap peak.
[2623521.681503] systemd[1]: Starting systemd-udevd.service - Rule-based Manager for Device Events and Files...
[2623521.689656] systemd-journald[133568]: Collecting audit messages is disabled.
[2623521.701481] systemd[1]: Started systemd-journald.service - Journal Service.
[2819765.176050] workqueue: psi_avgs_work hogged CPU for &gt;10000us 11 times, consider switching to WQ_UNBOUND
[2959976.027648] loop10: detected capacity change from 0 to 130616
[2959984.501900] loop13: detected capacity change from 0 to 778256
[2959984.700322] kauditd_printk_skb: 3 callbacks suppressed
[2959984.700326] audit: type=1400 audit(1777953000.113:196): apparmor="STATUS" operation="profile_load" profile="unconfined" name="snap-update-ns.code" pid=147474 comm="apparmor_parser"</pre
      >
      <div class="" style="bottom: -5.4%; font-size: 10vh; left: 11%; position: absolute; width: 109%; height: 37%; color: #0000000a">ARKNIGHTS ONLY</div>
      <div class="" style="background: #000000; bottom: 52.6%; font-size: 6vh; left: 11.5%; position: absolute; width: 32.6%; height: 25%; color: #ffffff; font-family: font1">05 SEPT</div>
      <div class="" style="bottom: 26.6%; font-size: 10vh; left: 11.1%; position: absolute; width: 109%; height: 37%; color: #000000; font-family: font5">coming soon</div>
      <div class="" style="background: #000000; bottom: 26%; font-size: 10vh; left: 2%; position: absolute; width: 109%; height: 0.2%; color: #000000"></div>
      <div class="" style="bottom: 26%; font-size: 10vh; left: 46%; position: absolute; width: 0.1%; height: 79.2%; color: #000000; border-right: 1px dotted black"></div>
      <div class="" style="bottom: 26.3%; font-size: 10vh; left: 40%; position: absolute; width: 64.1%; height: 5.5%; color: #000000; border-top: 1px dotted black"></div>
    </div>
    <mainMenu />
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

.expandDetail{
  background: #2196F3;
  filter: drop-shadow(rgb(19, 85, 135) 1vh 1vh 0.2vh)
}

.expandDetail:hover{
  background: white;
  filter: drop-shadow(1vh 1vh 0.2vh #2196f3);
}
</style>
