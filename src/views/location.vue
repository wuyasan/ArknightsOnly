<template>
  <div class="location" style="perspective: 100vh; transform-style: preserve-3d; height: 100%; width: 100%">
    <div class="bgContainer" style="position: absolute; inset: 0; width: calc(4vh + 102vw); height: calc(2vh + 102vh); overflow: hidden; filter: blur(2vh) saturate(0%) contrast(34%) brightness(0.7) sepia(0.4) hue-rotate(402deg); top: -1vh; left: -1vw">
      <div class="bgStage" style="position: absolute; left: 50%; top: 50%; width: 120vw; height: 120vh; transform: translate(-50%, -50%)">
        <img src="/public/0-gate.png" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover" />
        <img src="/public/1-field.png" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; filter: brightness(37%)" />
        <img src="/public/2-ship.png" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover" />
        <img src="/public/3-ppl.png" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; filter: saturate(59%) brightness(0.5)" />
        <img src="/public/4-visual.png" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover" /></div>
    </div>
    <div class="fgContainer">
      <div style="position: absolute; font-size: 20vh; font-family: font5; font-weight: 900; color: #c1fff1; left: 1vw; bottom: -8vh">//LOCATION</div>
      <div class="mainContent" style="position: absolute; width: 82vh; height: 50vh; background: #ff6f44; top: 15vh; left: 13vw; overflow: hidden">
        <div class="mainContent" style="position: absolute; width: 82vh; height: 57vh; background: #333231; top: -1vh; left: 41%; overflow: hidden">
          <div class="fancybf" style="mix-blend-mode: screen; opacity: 0.1">
            <div style="min-height: 100vh; width: 100%; background-color: #ffffff; background-image: linear-gradient(to right, #000000 3px, transparent 1px), linear-gradient(to bottom, #000000 3px, transparent 1px); background-size: 5px 5px"></div>
            <img src="/public/photo-1691314894350-eb34576b1564.avif" style="position: absolute; left: -242%; top: -95%; width: 385%; filter: contrast(943%) invert(100%) saturate(0) brightness(1); mix-blend-mode: multiply" />
          </div>
        </div>
      </div>
    </div>
    <div class="fgContainer">
      <div style="position: absolute; font-size: 20vh; font-family: font5; font-weight: 900; color: #c1fff1; left: 1vw; bottom: -8vh">//LOCATION</div>
      <div class="mainContent" style="position: absolute; width: 95vh; height: 63vh; background: #2196f3; top: 15vh; left: 13vw; overflow: hidden">
        <div class="mainContent" style="position: absolute; width: 59%; height: 100%; background: #333231; top: 0vh; left: 41%; overflow: hidden">
          <div class="fancybf" style="mix-blend-mode: screen; opacity: 0.1">
            <div style="min-height: 100vh; width: 100%; background-color: #ffffff; background-image: linear-gradient(to right, #000000 3px, transparent 1px), linear-gradient(to bottom, #000000 3px, transparent 1px); background-size: 5px 5px"></div>
            <img src="/public/photo-1691314894350-eb34576b1564.avif" style="position: absolute; left: -242%; top: -95%; width: 385%; filter: contrast(943%) invert(100%) saturate(0) brightness(1); mix-blend-mode: multiply" />
          </div>
          <div class="content">
            <div class="next">
              <div style="position: absolute; bottom: -2%; width: 9vh; right: 9%; background-image: radial-gradient(#e5e7eb33 1px, transparent 1px); background-size: 20px 20px; height: 19%"></div>
              <img src="/public/ChatGPT%20Image%202026%E5%B9%B45%E6%9C%887%E6%97%A5%2016_52_47.png" style="position: absolute; bottom: 5%; width: 7vh; filter: invert(1) drop-shadow(-2vh -3vh 10px gray); transform: rotateZ(-90deg); right: 8%" />
            </div>
          </div>
        </div>
      </div>
    </div>
    <mainMenu />
  </div>
</template>

<script>
import { mapActions, mapState } from "pinia";
import { useUserStore } from "../stores/store";
import horizontalttl from "../components/horizontalttl.vue";
import mainMenu from "../components/mainMenu.vue";

import gem from "../components/gem.vue";

export default {
  components: { horizontalttl, gem, mainMenu },

  data() {
    return {};
  },

  computed: {
    ...mapState(useUserStore, ["stateDump"]),
  },

  methods: {},

  mounted() {},

  beforeUnmount() {},
};
</script>
<style>
</style>
