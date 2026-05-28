<template>
  <div class="mainmenu" style="position: absolute; width: 50vh; right: 8%; top: 23%; transform: rotateY(-5deg) translateZ(8vh); filter: drop-shadow(rgba(100, 100, 100, 0.6) 0.9vh 0.7vh 0.3vh); transition: height 0.5s cubic-bezier(1, 0.02, 0.17, 1)" :style="{ height: isTourist ? '0vh' : '61vh' }">
    <div class="topContainer" style="position: absolute; width: 100%; height: 61vh">
      <img class='smbtnHover' src="/public/ChatGPT%20Image%202026%E5%B9%B45%E6%9C%887%E6%97%A5%2023_56_55.png" style="position: absolute; top: -11%; width: 8%;  transform: rotateY(180deg);cursor:pointer; " />
      <img class='smbtnHover' src="/public/ChatGPT%20Image%202026%E5%B9%B45%E6%9C%888%E6%97%A5%2000_32_25.png" style="position: absolute; top: -10.4%; transform: rotateY(180deg); cursor:pointer; left: 8%; mix-blend-mode: screen; height: 5.3%; width: 10%" />
      <img class='smbtnHover' @click.stop="
            setConfirm(
              'Switch to tablet/pc mode',
              'The website will reload into a different mode.',
              () => {
                setMobile();
              },
              () => {
                return
              }
            );" src="/public/May_12_2026_08_20_19_PM.png" style="position: absolute; top: -10.7%;  transform: rotateY(180deg); left: 18%; cursor:pointer; width: 7.4%" />
      <div style="position: absolute; width: 100%; height: 0.1vh; background: linear-gradient(90deg, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0) 100%); top: -4%"></div>
      <div v-if="!isTourist" style="position: absolute; width: 100%; height: 0.1vh; background: linear-gradient(90deg, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0) 100%); bottom: 25%"></div>
    </div>
    <div style="position: absolute; width: 100%; height: 100%; overflow: hidden">
      <div class="welcomePage btnHover" @click.stop="setWindow('information')" style="position: absolute; width: 79%; height: 20%; background: #262626; top: 6%; left: 11%;cursor: pointer">
        <div style="position: absolute; width: 100%; height: 100%; top: 0%; font-size: 3.4vh; font-family: font9; color: white; font-weight: 900; overflow: hidden"><img style="position: absolute; height: 462%; top: -2%; left: -42%; font-size: 3.4vh; font-family: font9; color: white; font-weight: 900; mix-blend-mode: screen" src="/public/bd813a5f-e472-4298-902c-055a99f60377.png" /></div>
        <div style="position: absolute; width: 31%; height: 9%; top: -2%; left: 24%; font-size: 3.4vh; font-family: font9; color: white; font-weight: 900">WELCOME</div>
        <div style="position: absolute; width: 31%; height: 9%; top: 28%; left: 24%; font-size: 2.1vh; font-family: font9; color: white">欢迎</div>
        <div style="position: absolute; width: 144%; height: 9%; bottom: 36.2%; left: 0%; font-size: 4.8vh; font-family: font9; color: #ffffff14">ARKNIGHTS ONLY</div>
        <div style="position: absolute; width: 31%; height: 102%; background: #ffffff8a; top: -17%; left: -9%; font-size: 3.4vh; font-family: font9; color: white; font-weight: 900">
          <div style="position: absolute; width: 31%; height: 102%; background: #ffffff47; top: -17%; left: -9%; font-size: 3.4vh; font-family: font9; color: white; font-weight: 900"></div>
          <div style="position: absolute; width: 31%; height: 102%; top: 29%; left: -9%; font-size: 3.4vh; font-family: font9; color: white; font-weight: 900">Days</div>
          <div style="position: absolute; width: 31%; height: 102%; top: 6%; left: -8%; font-size: 3.4vh; font-family: font9; color: #2196f3; font-weight: 900; text-align: right">{{ daysLeftUntilSep5 }}</div>
          <div style="position: absolute; width: 31%; height: 102%; top: -17%; left: -9%; font-size: 3.4vh; font-family: font9; color: white; font-weight: 900">REMAINING</div>
        </div>
      </div>
      <div style="position: absolute; width: 94%; height: 20%; background: #262626; top: 53%; left: 4%">
        <div style="position: absolute; width: 0.2%; height: 88%; top: 7%; font-size: 3.4vh; font-family: font9; color: white; font-weight: 900; overflow: hidden; background: linear-gradient(0deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 1) 50%, rgba(255, 255, 255, 0) 100%); left: 48%; "></div>
        <div
          class="shop btnHover"
          @click="
            setLoading();
            setConfirm(
              'Not Implemented',
              'This feature is not yet implemented.',
              () => {
                setunLoading();
              },
              null
            );
          "
          style="position: absolute; width: 34%; height: 20%; background: rgb(83 83 83); top: 35%; left: 57%;cursor: pointer"
        >
          <img src="/public/ChatGPT Image 2026年5月12日 20_54_13.png" style="position: absolute; top: -179%; left: -23%; height: 492%; mix-blend-mode: screen" />
          <div style="position: absolute; width: 31%; height: 9%; top: -21%; left: 116%; font-size: 3.4vh; font-family: font9; color: rgba(255, 255, 255, 0.14); font-weight: 900; transform: rotateZ(90deg)">Merch</div>
          <div style="position: absolute; width: 90%; height: 9%; top: -130%; left: 28%; font-size: 4.1vh; font-family: font9; color: white">采购</div>
          <div style="position: absolute; width: 90%; height: 9%; top: 33%; left: 54%; font-size: 4.1vh; font-family: font9; color: white">中心</div>
        </div>
        <div
          class="ticket btnHover"
          @click="
            setLoading();
            setConfirm(
              'Not Implemented',
              'This feature is not yet implemented.',
              () => {
                setunLoading();
              },
              null
            );
          "
          style="position: absolute; width: 30%; height: 20%; background: #262626; top: 29%; left: 6% ;cursor: pointer"
        >
          <div style="position: absolute; width: 121%; height: 100%; top: 0%; font-size: 3.4vh; font-family: font9; color: white; font-weight: 900; overflow: hidden; background: linear-gradient(45deg, rgba(87, 87, 87, 1) 0%, rgba(255, 255, 255, 1) 100%)"></div>
          <div style="position: absolute; width: 31%; height: 9%; top: 97%; left: -1%; font-size: 3.4vh; font-family: font9; color: white; font-weight: 900">TICKETING</div>
          <div style="position: absolute; width: 31%; height: 9%; top: 49%; left: -1%; font-size: 2.1vh; font-family: font9; color: white">购票</div>
        </div>
      </div>
      <div
        class="location btnHover"
        @click="
          setLoading();
          setConfirm(
            'Not Implemented',
            'This feature is not yet implemented.',
            () => {
              setunLoading();
            },
            null
          );
        "
        style="position: absolute; width: 34%; height: 20%; background: #262626; top: 29%; left: 4%;cursor: pointer"
      >
        <div style="position: absolute; width: 100%; height: 100%; top: 0%; font-size: 3.4vh; font-family: font9; color: white; font-weight: 900; overflow: hidden; background: linear-gradient(45deg, rgb(0 0 0) 0%, rgb(0 0 0) 100%)"><img src="/public/ChatGPT%20Image%202026%E5%B9%B45%E6%9C%886%E6%97%A5%2017_13_55.png" style="position: absolute; width: 371%; mix-blend-mode: screen; opacity: 0.3; left: -65%" /></div>
        <div style="position: absolute; width: 53%; height: 100%; top: 2%; font-size: 3.4vh; font-family: font9; color: white; font-weight: 900; overflow: hidden"><img src="/public/ChatGPT%20Image%202026%E5%B9%B45%E6%9C%886%E6%97%A5%2022_00_35.png" style="position: absolute; width: 117%; mix-blend-mode: screen; left: -21%" /></div>
        <div style="position: absolute; width: 31%; height: 43%; top: 16%; left: 59%; font-size: 3.4vh; font-family: font9; color: #f70000; font-weight: 900; mix-blend-mode: multiply; filter: invert(100%)">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M128 252.6C128 148.4 214 64 320 64C426 64 512 148.4 512 252.6C512 371.9 391.8 514.9 341.6 569.4C329.8 582.2 310.1 582.2 298.3 569.4C248.1 514.9 127.9 371.9 127.9 252.6zM320 320C355.3 320 384 291.3 384 256C384 220.7 355.3 192 320 192C284.7 192 256 220.7 256 256C256 291.3 284.7 320 320 320z"></path></svg>
        </div>
        <div style="position: absolute; width: 31%; height: 9%; top: 66%; left: 3%; font-size: 3.4vh; font-family: font9; color: white; font-weight: 900">LOCATION</div>
        <div style="position: absolute; width: 31%; height: 9%; top: 54%; left: 72%; font-size: 2.1vh; font-family: font9; color: white">地点</div>
      </div>
      <div
        class="schedule btnHover"
        @click="
          setLoading();
          setConfirm(
            'Not Implemented',
            'This feature is not yet implemented.',
            () => {
              setunLoading();
            },
            null
          );
        "
        style="position: absolute; width: 34%; height: 20%; background: #262626; top: 29%; left: 43%;cursor: pointer"
      >
        <div style="position: absolute; width: 100%; height: 100%; top: 0%; font-size: 3.4vh; font-family: font9; color: white; font-weight: 900; overflow: hidden; background: linear-gradient(45deg, rgb(0 0 0) 0%, rgb(0 0 0) 100%)"><img src="/public/ChatGPT%20Image%202026%E5%B9%B45%E6%9C%886%E6%97%A5%2017_13_55.png" style="position: absolute; width: 371%; mix-blend-mode: screen; opacity: 0.3" /></div>
        <div style="position: absolute; width: 57%; height: 100%; top: 2%; font-size: 3.4vh; font-family: font9; color: white; font-weight: 900; overflow: hidden"><img src="/public/JET_32_GlowReady_Main_x.png" style="position: absolute; width: 92%; mix-blend-mode: difference; left: -21%" /><img src="/public/JET_32_GlowReady_Main_x.png" style="position: absolute; width: 58%; mix-blend-mode: difference; left: 43%" /></div>
        <div style="position: absolute; width: 31%; height: 43%; top: 16%; left: 59%; font-size: 3.4vh; font-family: font9; color: #f70000; font-weight: 900; mix-blend-mode: multiply; filter: invert(100%)">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M128 252.6C128 148.4 214 64 320 64C426 64 512 148.4 512 252.6C512 371.9 391.8 514.9 341.6 569.4C329.8 582.2 310.1 582.2 298.3 569.4C248.1 514.9 127.9 371.9 127.9 252.6zM320 320C355.3 320 384 291.3 384 256C384 220.7 355.3 192 320 192C284.7 192 256 220.7 256 256C256 291.3 284.7 320 320 320z"></path></svg>
        </div>
        <div style="position: absolute; width: 31%; height: 9%; top: 66%; left: 3%; font-size: 3.3vh; font-family: font9; color: white; font-weight: 900">SCHEDULE</div>
        <div style="position: absolute; width: 31%; height: 9%; top: 54%; left: 74%; font-size: 2.1vh; font-family: font9; color: white">日程</div>
      </div>
    </div>
    <div
      @click.stop="
        setTourist();
        iskvExplored = true;
      "
      id="collapse"
      class="btnHover"
      style="position: absolute; width: 34%; height: 6vh; background: #262626; top: 77%; left: 64%; cursor: pointer"
    >
      <div style="position: absolute; width: 100%; height: 100%; top: 0%; font-size: 3.4vh; font-family: font9; color: white; font-weight: 900; overflow: hidden; background: linear-gradient(45deg, rgba(87, 87, 87, 1) 0%, rgba(255, 255, 255, 1) 100%)"></div>
      <div style="position: absolute; width: 31%; height: 9%; top: 36%; left: -4%; font-size: 3.4vh; font-family: font9; color: white; font-weight: 900">{{ isTourist ? "expand" : "collapse" }}</div>
      <div style="position: absolute; width: 31%; height: 9%; top: 12%; left: -4%; font-size: 2.1vh; font-family: font9; color: white">{{ isTourist ? "展开" : "收起" }}</div>
      <div style="position: absolute; width: 82%; height: 9%; top: 12%; left: 29%; font-size: 2.1vh; font-family: font5; color: #0000005c">F = m x g</div>
      <img src="/public/JET_32_GlowReady_Main_x.png" style="position: absolute; height: 45%; filter: saturate(0) invert(100%); right: 1%; bottom: 42%; opacity: 1.5" /><img src="/public/JET_32_GlowReady_Main_x.png" style="position: absolute; height: 45%; filter: saturate(0) invert(100%); right: 1%; bottom: 32%; opacity: 0.5" /><img src="/public/JET_32_GlowReady_Main_x.png" style="position: absolute; height: 45%; filter: saturate(0) invert(100%); right: 1%; bottom: 22%; opacity: 0.5" />
      <div style="position: absolute; top: -13%; left: 21%; width: 5.6%; height: 3.4%">
        <gem v-if="!iskvExplored" />
      </div>
    </div>
  </div>
</template>
<script>
import { mapActions, mapState } from "pinia";
import { setMobile, useUserStore } from "../stores/store";
import gem from "../components/gem.vue";

//const text = ref('# Hello Editor');

export default {
  components: {
    gem,
  },

  data() {
    return {
      iskvExplored: false,
      // Updated every animation frame
      nowMs: Date.now(),
    };
  },

  computed: {
    ...mapState(useUserStore, ["stateDump", "isTourist"]),
    sep5TargetMs() {
      // September 5, 2026, 00:00:00 local time
      // JS month is 0-indexed, so September = 8
      return new Date(2026, 8, 5, 0, 0, 0, 0).getTime();
    },

    msLeftUntilSep5() {
      return Math.max(0, this.sep5TargetMs - this.nowMs);
    },

    daysLeftUntilSep5() {
      const msPerDay = 1000 * 60 * 60 * 24;
      return Math.ceil(this.msLeftUntilSep5 / msPerDay);
    },
  },

  methods: {
    ...mapActions(useUserStore, ["setLoading", "setunLoading", "setConfirm", "setTourist", "setMobile", "setWindow",]),
  },

  mounted() {},

  updated() {},
};
</script>
<style>
.btnHover:hover {
  filter: brightness(1.3);
}

.smbtnHover:hover {
  background:white;
  filter: invert(0) brightness(1) grayscale(1);
}

.smbtnHover {
  filter: invert(1) brightness(2);
}
</style>
