<template>
  <!-- Desktop / Tablet template -->
  <div
    v-if="!isMobile"
    class="infopage infopage--desktop"
    style="overflow: hidden; position: absolute; width: 100vw; height: 100vh; left: 0%; top: 0%; background: rgb(255, 255, 255);"
  >
    <div class="bg" style="position:absolute;left:0%;right:0%;background-image:linear-gradient(rgb(255, 255, 255), rgb(190, 254, 255));height:48vh;bottom:0px;"></div>
    <div class="bg" style="position:absolute;left:0%;right:0%;background-image:linear-gradient(rgb(255 164 251), rgb(255 255 255));height:48vh;top:0px;"></div>
    <div class="bg" style="position:absolute;right: 0%;background:linear-gradient(251deg, rgba(0, 0, 0, 1) 0%, rgb(255 255 255 / 0%) 50%);height:101vh;top:0px;width: 54%;"></div>
    <div class="bg" style="position:absolute;right: 0%;background:linear-gradient(251deg, rgb(0 0 0 / 5%) 31%, rgb(255 255 255 / 0%) 32%);height:101vh;top:0px;width:209%;"></div>
    <div class="bg" style="position:absolute;left: -46%;background:linear-gradient(251deg, rgb(0 0 0 / 5%) 31%, rgb(255 255 255 / 0%) 32%);height:101vh;top:0px;width:209%;transform:rotateY(180deg);"></div>

    <div class="left-ui-bg" aria-hidden="true"></div>
    <div class="right-mask" aria-hidden="true"></div>

    <div class="contentpanel" style="position:absolute;height:40%;top:35vh;width:100%;z-index:4;">
      <div class="switchpanel" style="position:absolute;right: -0.8vh;width: 7vh;height: 77vh;top: -25vh;">
        <div style="position:absolute;height:100%;width: 0.2vh;background-image: linear-gradient(to bottom,rgba(255, 255, 255, 0) 1%, rgba(255, 255, 255, 1) 20%,rgba(255, 255, 255, 1) 80%,rgba(255, 255, 255, 0) 100%);top:1%;left: 43%;"></div>

        <div
          class="submenubtn"
          @click="switchSubpanel('when')"
          :style="{ background: currentSubpanel === 'when' ? 'white' : 'grey' }"
          style="position:absolute;width:2vh;height:2vh;top: 10%;left: 28%; filter: drop-shadow(0vh 0vh 1vh black);cursor: pointer"
        >
          <div v-if="currentSubpanel != 'when'" style="position:absolute;width:2vh;height:2vh;top: 0.5vh;left: 0.5vh;border: solid white 0.2vh;opacity:0.5"></div>
          <div v-if="currentSubpanel == 'when'" class="whenselect" style="position:absolute;width: 3.6vh;height: 3.6vh;left: -0.8vh;border: solid white 0.2vh;"></div>
          <div class="frosted-panel_info frosted-chip_info" style=" position: absolute;right: 140%;top: -47%;color: white;opacity: 1;font-size: 2vh;text-align: center;">WHEN</div>
          <div class="submenubtn" style="position:absolute;top:0%;left:0%;height:100%;width:100%;"></div>
          <gem v-if="unexplored['when']" />
        </div>

        <div
          class="submenubtn"
          @click="switchSubpanel('where')"
          :style="{ background: currentSubpanel === 'where' ? 'white' : 'grey' }"
          style="position:absolute;width:2vh;height:2vh;top: 53%;left: 28%;filter: drop-shadow(0vh 0vh 1vh black);cursor: pointer"
        >
          <div v-if="currentSubpanel != 'where'" style="position:absolute;width:2vh;height:2vh;top: 0.5vh;left: 0.5vh;border: solid white 0.2vh;opacity:0.5"></div>
          <div v-if="currentSubpanel == 'where'" class="whereselect" style="position:absolute;width: 3.6vh;height: 3.6vh;top:-0.8vh;border: solid white 0.2vh;"></div>
          <div class="frosted-panel_info frosted-chip_info" style=" position: absolute;right: 140%;top: -47%;color: white;opacity: 1;font-size: 2vh;text-align: center;">WHERE</div>
          <div class="submenubtn" style="position:absolute;top:0%;left:0%;height:100%;width:100%;"></div>
          <gem v-if="unexplored['where']" />
        </div>

        <div
          @click="switchSubpanel('who')"
          :style="{ background: currentSubpanel === 'who' ? 'white' : 'grey' }"
          style="position:absolute;width:2vh;height:2vh;top: 88%;left: 28%;filter: drop-shadow(0vh 0vh 1vh black);cursor: pointer"
        >
          <div v-if="currentSubpanel != 'who'" style="position:absolute;width:2vh;height:2vh;top: 0.5vh;left: 0.5vh;border: solid white 0.2vh;opacity:0.5"></div>
          <div v-if="currentSubpanel == 'who'" class="whoselect" style="position:absolute;width: 3.6vh;height: 3.6vh;left: -0.8vh;border: solid white 0.2vh;"></div>
          <div class="frosted-panel_info frosted-chip_info" style=" position: absolute;right: 140%;top: -47%;color: white;opacity: 1;font-size: 2vh;text-align:center;">
            WHO<br><span style="font-size:1vh; opacity:0.8; letter-spacing:0.2vh;">(GUESTS)</span>
          </div>
          <div class="submenubtn" style="position:absolute;top:0%;left:0%;height:100%;width:100%;"></div>
          <gem v-if="unexplored['who']" />
        </div>
      </div>

      <when v-if="currentSubpanel == 'when'" />
      <where v-if="currentSubpanel == 'where'" />
      <who v-if="currentSubpanel == 'who'" />
    </div>

    <div class="fg">
      <transition name="character-fade" mode="out-in">
        <img
          :key="currentCharacter.src"
          :src="currentCharacter.src"
          class="main-character main-character--desktop"
        />
      </transition>

      <img
        src="/角色遮罩.png"
        style="position:absolute;height:100%;left:4.5%;z-index:3; opacity: 0.6"
      />
    </div>

    <!-- 立绘切换按钮 Desktop -->
    <div class="character-switch character-switch--desktop">
      <button class="character-switch__btn" @click.stop="prevCharacter">
        <img src="/arrow-left.png" alt="Previous" />
      </button>

      <div class="character-switch__count">
        {{ activeCharacter + 1 }} / {{ characters.length }}
      </div>

      <button class="character-switch__btn" @click.stop="nextCharacter">
        <img src="/arrow-right.png" alt="Next" />
      </button>
    </div>

    <!-- Maid Cafe 独立浮动按钮 -->
    <a
      class="maid-fab maid-fab--desktop"
      href="https://www.ny-miku-only.com/book-online"
      target="_blank"
      rel="noreferrer"
      aria-label="Reserve Maid Cafe"
    >
      <img class="maid-fab__icon" src="/maidcafe.jpg" alt="" aria-hidden="true" />

      <svg class="maid-fab__ring" viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <path
            id="maidTextPath"
            d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"
          />
        </defs>
        <text>
          <textPath href="#maidTextPath" startOffset="50%" text-anchor="middle">
            RESERVE MAID CAFE • RESERVE MAID CAFE •
          </textPath>
        </text>
      </svg>
    </a>
  </div>

  <!-- Mobile template -->
  <div
    v-else
    class="infopage infopage--mobile"
    style="position:absolute; width:100vw; height:100vh; left:0%; top:0%; background: rgb(255, 255, 255);"
  >
    <div class="bg" style="position:absolute;left:0%;right:0%;background-image:linear-gradient(rgb(255, 255, 255), rgb(190, 254, 255));height:48vh;bottom:0px;"></div>
    <div class="bg" style="position:absolute;left:0%;right:0%;background-image:linear-gradient(rgb(255 164 251), rgb(255 255 255));height:48vh;top:0px;"></div>
    <div class="bg" style="position:absolute;right: 0%;background:linear-gradient(251deg, rgba(0, 0, 0, 1) 0%, rgb(255 255 255 / 0%) 50%);height:101vh;top:0px;width: 54%;"></div>
    <div class="bg" style="position:absolute;right: 0%;background:linear-gradient(251deg, rgb(0 0 0 / 5%) 31%, rgb(255 255 255 / 0%) 32%);height:101vh;top:0px;width:209%;"></div>
    <div class="bg" style="position:absolute;left: -46%;background:linear-gradient(251deg, rgb(0 0 0 / 5%) 31%, rgb(255 255 255 / 0%) 32%);height:101vh;top:0px;width:209%;transform:rotateY(180deg);"></div>

    <div class="left-ui-bg" aria-hidden="true"></div>
    <div class="right-mask" aria-hidden="true"></div>

    <div class="fg">
      <transition name="character-fade" mode="out-in">
        <img
          :key="currentCharacter.src"
          :src="currentCharacter.src"
          class="main-character main-character--mobile"
        />
      </transition>
    </div>

    <!-- 立绘切换按钮 Mobile -->
    <div class="character-switch character-switch--mobile">
      <button class="character-switch__btn" @click.stop="prevCharacter">
        <img src="/arrow-left.png" alt="Previous" />
      </button>

      <div class="character-switch__count">
        {{ activeCharacter + 1 }} / {{ characters.length }}
      </div>

      <button class="character-switch__btn" @click.stop="nextCharacter">
        <img src="/arrow-right.png" alt="Next" />
      </button>
    </div>

    <!-- Maid Cafe 独立浮动按钮 -->
    <a
      class="maid-fab maid-fab--mobile"
      href="https://www.ny-miku-only.com/book-online"
      target="_blank"
      rel="noreferrer"
      aria-label="Reserve Maid Cafe"
    >
      <img class="maid-fab__icon" src="/maidcafe.jpg" alt="" aria-hidden="true" />

      <svg class="maid-fab__ring" viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <path
            id="maidTextPathM"
            d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"
          />
        </defs>
        <text>
          <textPath href="#maidTextPathM" startOffset="50%" text-anchor="middle">
            RESERVE MAID CAFE • RESERVE MAID CAFE •
          </textPath>
        </text>
      </svg>
    </a>

    <div class="m-shell">
      <div class="m-tabs">
        <button class="m-tab" :class="{ active: mTab === 'when' }" @click="switchSubpanel('when')">
          <span class="m-tab-label">WHEN</span>
          <span v-if="unexplored.when" class="m-gem-wrap" aria-hidden="true">
            <gem class="m-gem-inner" />
          </span>
        </button>

        <button class="m-tab" :class="{ active: mTab === 'where' }" @click="switchSubpanel('where')">
          <span class="m-tab-label">WHERE</span>
          <span v-if="unexplored.where" class="m-gem-wrap" aria-hidden="true">
            <gem class="m-gem-inner" />
          </span>
        </button>

        <button class="m-tab" :class="{ active: mTab === 'who' }" @click="switchSubpanel('who')">
          <span class="m-tab-label">WHO <span class="m-tab-sub">(GUESTS)</span></span>
          <span v-if="unexplored.who" class="m-gem-wrap" aria-hidden="true">
            <gem class="m-gem-inner" />
          </span>
        </button>
      </div>

      <div class="m-panel frosted-panel_info">
        <div class="m-scroll">
          <when v-if="mTab === 'when'" />
          <where v-else-if="mTab === 'where'" />
          <who v-else />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions, mapState } from "pinia";
import { useUserStore } from "../stores/store";

import when from "../components/when.vue";
import where from "../components/where.vue";
import who from "../components/who.vue";
import gem from "../components/gem.vue";

export default {
  components: { when, where, who, gem },

  data() {
    return {
      currentSubpanel: "when",
      unexplored: { when: true, where: true, who: true },

      activeCharacter: 0,

      characters: [
        {
          name: "Visual 01",
          src: "/mikuonly2026.png",
        },
        {
          name: "Visual 02",
          src: "/character-2.png",
        },
        {
          name: "Visual 03",
          src: "/character-3.png",
        },
      ],

      isMobile: false,
      mTab: "when",
      _onResize: null,

      now: Date.now(),
      _tick: null,

      ticketing: {
        entry: "https://www.ny-miku-only.com/event-details/miku-only-ny-2026-entry-admission",
        general: "https://www.ny-miku-only.com/event-details/miku-only-ny-2026-general-admission",
        vip: "https://www.ny-miku-only.com/event-details/miku-only-ny-2026-vip-admission",
      },

      mapUrl: "https://www.google.com/maps/search/?api=1&query=Melrose+Ballroom+36-08+33rd+St+Queens+NY+11106",

      whereImages: ["/eventspace2.jpg", "/eventspace1.png", "/eventspace3.jpg"],
      whereImageIndex: 0,

      guests: [
        { id: "mikusagi01", name: "mikusagi01", role: "GUEST", insta: "mikusagi01", avatar: "/mikusagi01.png" },
        { id: "miraidol_official", name: "miraidol_official", role: "GUEST", insta: "miraidol_official", avatar: "/miraidol_official.jpg" },
        { id: "humanwannabes", name: "humanwannabes", role: "GUEST", insta: "humanwannabes", avatar: "/humanwannabes.jpg" },
        { id: "vvbv_anwei", name: "vvbv_anwei", role: "GUEST", insta: "vvbv_anwei", avatar: "/vvbv_anwei.jpg" },
        { id: "huluwa_orzlaplace", name: "huluwa_orzlaplace", role: "GUEST", insta: "huluwa_orzlaplace", avatar: "/huluwa_orzlaplace.jpg" },
        { id: "suyinsama", name: "suyinsama", role: "GUEST", insta: "suyinsama", avatar: "/suyinsama.jpg" },
      ],
    };
  },

  computed: {
    ...mapState(useUserStore, ["stateDump"]),

    currentCharacter() {
      return this.characters[this.activeCharacter];
    },

    startAtISO() {
      return "2026-03-07T00:00:00-05:00";
    },

    countdown() {
      const target = new Date(this.startAtISO).getTime();
      let diff = target - this.now;

      const over = diff <= 0;
      if (diff < 0) diff = 0;

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      return { days, hours, minutes, seconds, over };
    },

    etaTotalHours() {
      return this.countdown.days * 24 + this.countdown.hours;
    },

    etaMM() {
      return String(this.countdown.minutes).padStart(2, "0");
    },

    etaSS() {
      return String(this.countdown.seconds).padStart(2, "0");
    },

    curWhereImage() {
      return this.whereImages[this.whereImageIndex];
    },
  },

  methods: {
    ...mapActions(useUserStore, ["sendchat", "getUsername"]),

    switchSubpanel(subp) {
      this.unexplored[subp] = false;
      this.currentSubpanel = subp;
      if (this.isMobile) this.mTab = subp;
    },

    nextCharacter() {
      this.activeCharacter = (this.activeCharacter + 1) % this.characters.length;
    },

    prevCharacter() {
      this.activeCharacter =
        (this.activeCharacter - 1 + this.characters.length) % this.characters.length;
    },

    updateIsMobile() {
      this.isMobile = window.matchMedia("(max-width: 1300px)").matches;
      if (this.isMobile) this.mTab = this.currentSubpanel;
    },
  },

  mounted() {
    this.updateIsMobile();
    this._onResize = () => this.updateIsMobile();
    window.addEventListener("resize", this._onResize, { passive: true });

    this._tick = window.setInterval(() => {
      this.now = Date.now();
    }, 1000);
  },

  beforeUnmount() {
    if (this._onResize) window.removeEventListener("resize", this._onResize);
    if (this._tick) window.clearInterval(this._tick);
  },
};
</script>

<style>
/* =========================
   Base / Z-Index system
   ========================= */
.infopage {
  position: absolute;
  inset: 0;
  overflow: hidden;
  isolation: isolate;
  font-family:
    "Avenir Next", Avenir, "Helvetica Neue", Helvetica,
    -apple-system, BlinkMacSystemFont,
    "SF Pro Display", "SF Pro Text",
    "Segoe UI", Roboto, Arial,
    "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  font-weight: 300;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: geometricPrecision;
}

/* gradient bg always bottom */
.infopage .bg {
  position: absolute;
  z-index: 0;
}

/* pattern overlay: desktop + mobile */
.infopage::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1;

  background-image: url("/背景图案透图.png");
  background-repeat: no-repeat;
  background-position: left top;
  background-size: contain;
  opacity: 0.5;
}

/* Left UI layer */
.infopage .left-ui-bg {
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  width: min(52vw, 720px);
  z-index: 2;
  pointer-events: none;
  user-select: none;

  background-image: url("/L_左侧UI组合.png");
  background-repeat: no-repeat;
  background-position: left top;
  background-size: auto 100%;
}

/* Right mask layer */
.infopage .right-mask {
  position: absolute;
  top: 0;
  right: 0;
  height: 100%;
  width: min(40vw, 720px);
  z-index: 2;
  pointer-events: none;
  user-select: none;

  background-image: url("/黑色遮罩.png");
  background-repeat: no-repeat;
  background-position: right top;
  background-size: auto 100%;
}

/* =========================
   Desktop
   ========================= */
.infopage--desktop .fg {
  position: absolute;
  inset: 0;
  z-index: 3;
  pointer-events: none;
}

/* ===== Maid Cafe FAB Desktop ===== */
.infopage--desktop .maid-fab--desktop {
  position: fixed;
  z-index: 9999;

  right: 49.5vw;
  top: 31.5%;

  width: clamp(72px, 6.2vw, 110px);
  height: clamp(72px, 6.2vw, 110px);

  display: grid;
  place-items: center;

  border-radius: 999px;
  text-decoration: none;
  cursor: pointer;

  filter: drop-shadow(0 10px 18px rgba(0, 0, 0, 0.22));
  transform: translateY(-50%);
}

.infopage--desktop .maid-fab__icon {
  width: 88%;
  height: 88%;
  object-fit: contain;
  display: block;
  border-radius: 999px;
}

/* 环绕文字 */
.infopage--desktop .maid-fab__ring {
  position: absolute;
  inset: -18%;
  width: 136%;
  height: 136%;
  pointer-events: none;
}

.infopage--desktop .maid-fab__ring text {
  font-family: font5, "Avenir Next", Arial, sans-serif;
  font-size: 9px;
  letter-spacing: 0.22em;
  fill: rgba(255, 255, 255, 0.92);
  text-transform: uppercase;
}

/* hover */
@media (hover:hover) {
  .infopage--desktop .maid-fab--desktop:hover {
    transform: translateY(-50%) scale(1.05);
  }
}

/* Make contentpanel a stable full-screen stage */
.infopage--desktop .contentpanel {
  position: absolute !important;
  inset: 0 !important;
  width: 100vw !important;
  height: 100vh !important;
  z-index: 4 !important;
}

/* switchpanel fixed */
.infopage--desktop .contentpanel > .switchpanel {
  position: absolute !important;
  right: -0.8vh !important;
  top: 10vh !important;
  width: 7vh !important;
  height: 77vh !important;
  z-index: 6 !important;
}

/* right side module stage */
.infopage--desktop .contentpanel > *:not(.switchpanel) {
  position: absolute !important;
  right: 16vh !important;
  top: 6vh !important;

  width: 84vh !important;
  height: 88vh !important;

  max-width: 58vw !important;
  max-height: 90vh !important;

  z-index: 5 !important;
}

/* switchpanel animation keep */
.switchpanel {
  animation-name: switchpanel;
  animation-delay: 0s;
  animation-duration: 0.5s;
  animation-iteration-count: 1;
  animation-timing-function: cubic-bezier(1, 0.02, 0.17, 1);
  animation-fill-mode: forwards;
}

@keyframes switchpanel {
  0% {
    height: 0vh;
  }

  100% {
    height: 77vh;
  }
}

/* frosted styles shared */
.frosted-panel_info {
  background: rgba(0, 0, 0, 0.10);
  backdrop-filter: blur(6px) saturate(1.1);
  -webkit-backdrop-filter: blur(6px) saturate(1.1);
  box-shadow: 0 1vh 2vh rgba(0, 0, 0, 0.35);
}

.frosted-chip_info {
  background: rgba(255, 255, 255, 0.12);
  padding: 0.4vh 1.6vh;
  backdrop-filter: blur(18px) saturate(1.3);
  -webkit-backdrop-filter: blur(18px) saturate(1.3);
  border: none;
  box-shadow: 0 0.4vh 1.2vh rgba(0, 0, 0, 0.35);
}

/* =========================
   Character switch system
   ========================= */
.main-character {
  user-select: none;
  -webkit-user-drag: none;
}

.main-character--desktop {
  filter: drop-shadow(4vh 4vh 1vh rgba(0, 0, 118, 0.2));
  position: absolute;
  height: 100%;
  left: 18%;
  z-index: 3;
  scale: 1.9;
  margin-top: 5.5vw;
}

.main-character--mobile {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.character-switch {
  position: absolute;
  z-index: 10000;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.2vh;
  pointer-events: auto;
}

.character-switch--desktop {
  left: 8vw;
  bottom: 8vh;
}

.character-switch--mobile {
  left: 50%;
  top: 20vh;
  transform: translateX(-50%);
}

.character-switch__btn {
  width: clamp(42px, 4.8vw, 78px);
  height: clamp(42px, 4.8vw, 78px);
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  display: grid;
  place-items: center;
  filter: drop-shadow(0 0.8vh 1.2vh rgba(0, 0, 0, 0.35));
  transition: transform 0.18s ease, filter 0.18s ease;
}

.character-switch__btn img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  pointer-events: none;
}

.character-switch__btn:hover {
  transform: scale(1.08);
  filter: drop-shadow(0 1vh 1.5vh rgba(0, 0, 0, 0.45));
}

.character-switch__count {
  min-width: 6.5vh;
  padding: 0.45vh 1.2vh;
  color: white;
  font-family: font5, "Avenir Next", Arial, sans-serif;
  font-size: clamp(13px, 1vw, 18px);
  letter-spacing: 0.08em;
  text-align: center;
  background: rgba(0, 0, 0, 0.35);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 999px;
  box-shadow: 0 0.6vh 1.2vh rgba(0, 0, 0, 0.25);
}

.character-fade-enter-active,
.character-fade-leave-active {
  transition:
    opacity 0.22s ease,
    transform 0.22s ease,
    filter 0.22s ease;
}

.character-fade-enter-from {
  opacity: 0;
  transform: translateX(2vw) scale(0.98);
  filter: blur(4px);
}

.character-fade-leave-to {
  opacity: 0;
  transform: translateX(-2vw) scale(0.98);
  filter: blur(4px);
}

/* =========================
   Mobile Layout
   ========================= */
.infopage--mobile {
  height: 100dvh;
  overflow: hidden;
}

/* mobile fg on top */
.infopage--mobile .fg {
  position: absolute;
  inset: 0;
  z-index: 3;
  pointer-events: none;
}

/* mobile shell full */
.infopage--mobile .m-shell {
  position: absolute;
  inset: 0;
  z-index: 4;
  display: flex;
  flex-direction: column;
}

/* tabs */
.infopage--mobile .m-tabs {
  position: relative;
  overflow: visible;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: clamp(12px, 3.2vw, 40px);
  padding: clamp(10px, 2.5vw, 14px) clamp(10px, 3vw, 16px) 6px;
  z-index: 6;
}

/* bigger, responsive m-tab */
.infopage--mobile .m-tab {
  appearance: none;
  border: 0;
  cursor: pointer;

  font-family: font5;
  font-size: clamp(16px, 2.4vw, 22px);
  letter-spacing: 0.08em;

  padding: clamp(10px, 1.6vw, 14px) clamp(14px, 2.2vw, 20px);
  border-radius: 999px;

  color: rgba(255, 255, 255, 0.95);
  background: rgba(90, 90, 90, 0.75);

  box-shadow: 0 10px 18px rgba(0, 0, 0, 0.12);
}

.infopage--mobile .m-tab.active {
  color: rgba(0, 0, 0, 0.92);
  background: rgba(255, 255, 255, 0.85);
  box-shadow: 0 12px 22px rgba(0, 0, 0, 0.18);
}

/* label 层级 */
.infopage--mobile .m-tab-label {
  position: relative;
  z-index: 1;
}

.infopage--mobile .m-tab-sub {
  font-size: 1.6vw;
  opacity: 0.9;
  letter-spacing: 0.06em;
}

/* panel transparent so character can be seen behind */
.infopage--mobile .m-panel.frosted-panel_info {
  background: rgba(255, 255, 255, 0.06) !important;
  backdrop-filter: blur(6px) saturate(1.15) !important;
  -webkit-backdrop-filter: blur(6px) saturate(1.15) !important;
  box-shadow: none !important;
  border: 1px solid rgba(255, 255, 255, 0.10);
}

/* panel area */
.infopage--mobile .m-panel {
  flex: 1;
  margin: 0 12px 14px;
  border-radius: 22px;
  overflow: hidden;
}

/* scroll area */
.infopage--mobile .m-scroll {
  height: 100%;
  overflow: auto;
  -webkit-overflow-scrolling: touch;
  padding: 0;
  box-sizing: border-box;
}

.infopage--mobile .m-scroll > * {
  width: 100%;
}

/* =========================
   <=1300: split 25vh / 75vh
   ========================= */
@media (max-width: 1300px) {
  /* mobile: hide UI overlays so character visible */
  .infopage--mobile .left-ui-bg,
  .infopage--mobile .right-mask {
    display: none;
  }

  /* top 1/4 fg window */
  .infopage--mobile .fg {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100vh;
    z-index: 3;
  }

  /* ===== Maid Cafe FAB Mobile ===== */
  .infopage--mobile .maid-fab--mobile {
    position: fixed;
    z-index: 9999;

    right: 16px;
    top: 120px;

    width: clamp(60px, 16vw, 88px);
    height: clamp(60px, 16vw, 88px);

    display: grid;
    place-items: center;

    border-radius: 999px;
    text-decoration: none;
    cursor: pointer;

    filter: drop-shadow(0 10px 18px rgba(0, 0, 0, 0.22));
  }

  .infopage--mobile .maid-fab--mobile .maid-fab__icon {
    width: 88%;
    height: 88%;
    object-fit: cover;
    display: block;
    border-radius: 999px;
  }

  .infopage--mobile .maid-fab--mobile .maid-fab__ring {
    position: absolute;
    inset: -18%;
    width: 136%;
    height: 136%;
    pointer-events: none;
  }

  .infopage--mobile .maid-fab--mobile .maid-fab__ring text {
    font-family: font5, "Avenir Next", Arial, sans-serif;
    font-size: 9px;
    letter-spacing: 0.22em;
    fill: rgba(255, 255, 255, 0.92);
    text-transform: uppercase;
  }

  /* character image */
  .infopage--mobile .fg img.main-character--mobile {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;

    object-fit: cover;
    object-position: 30% 30%;
    transform: none;
  }

  /* bottom 3/4 content */
  .infopage--mobile .m-shell {
    position: absolute;
    left: 0;
    right: 0;
    top: 25vh;
    bottom: 0;
    z-index: 4;

    display: flex;
    flex-direction: column;
    min-height: 0;
  }

  /* tabs stick inside bottom area */
  .infopage--mobile .m-tabs {
    position: relative;
    top: 0;
    z-index: 6;
    padding-top: 10px;
  }

  /* panel fills remaining space */
  .infopage--mobile .m-panel {
    position: relative;
    flex: 1 1 auto;
    min-height: 0;

    margin: 0 12px 12px;
    border-radius: 22px;
    overflow: hidden;
  }

  .character-switch--mobile {
    top: 21vh;
  }

  .character-switch__btn {
    width: clamp(42px, 10vw, 64px);
    height: clamp(42px, 10vw, 64px);
  }

  .character-switch__count {
    font-size: 13px;
  }
}

/* =========================
   iPad / tablet fine-tune
   ========================= */
@media (min-width: 769px) and (max-width: 1300px) {
  .infopage--mobile .fg {
    height: 50vh;
  }

  .infopage--mobile .m-shell {
    top: 28vh;
    height: 72vh;
  }

  .infopage--mobile .fg img.main-character--mobile {
    position: absolute;
    margin-bottom: 50vh;
  }
}

/* =========================
   Phone
   ========================= */
@media (max-width: 768px) {
  .when-panel {
    height: auto;
    overflow: visible;
    grid-template-rows:
      6%
      35%
      2%
      50%
      5%
      2%;
    row-gap: 10px;
    background-size: 95%;
    background-position: center top;
  }

  .infopage--mobile .fg {
    height: 60vh;
  }

  .infopage--mobile .m-shell {
    top: 26vh;
    height: 74vh;
  }

  .infopage--mobile .fg img.main-character--mobile {
    object-position: 50% 18%;
  }

  .character-switch--mobile {
    top: 22vh;
  }
}

/* =========================
   Ultra narrow screens
   ========================= */
@media (max-width: 420px) {
  .infopage--mobile .m-tabs {
    gap: 10px;
    padding-left: 10px;
    padding-right: 10px;
  }

  .infopage--mobile .m-tab {
    font-size: 16px;
    padding: 10px 14px;
  }

  .infopage--mobile .m-panel {
    left: 10px;
    right: 10px;
    top: 72px;
    bottom: 10px;
  }
}

/* ===== Force gem visible on infopage mobile tabs ===== */
.infopage--mobile .m-tab {
  position: relative !important;
  overflow: visible !important;
}

.infopage--mobile .m-tabs {
  overflow: visible !important;
}

.infopage--mobile .m-gem-wrap {
  position: absolute !important;
  top: -12px !important;
  right: -12px !important;
  width: 28px !important;
  height: 28px !important;
  z-index: 999 !important;
  pointer-events: none !important;

  display: grid !important;
  place-items: center !important;
}

/* 不管 gem 内部怎么写，强制它占满容器 */
.infopage--mobile .m-gem-wrap .m-gem-inner,
.infopage--mobile .m-gem-wrap svg,
.infopage--mobile .m-gem-wrap img {
  width: 100% !important;
  height: 100% !important;
  display: block !important;
}
</style>