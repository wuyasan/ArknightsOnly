<script>
import { mapActions, mapState } from "pinia";
import { useUserStore } from "../stores/store";

//const text = ref('# Hello Editor');

export default {
  components: {},

  data() {
    return {
      isCollapsed: false,
      // Updated every animation frame
      nowMs: Date.now(),
    };
  },

  computed: {
    ...mapState(useUserStore, ["confirm"]),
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
    ...mapActions(useUserStore, ["sendchat", "setConfirm"]),
  },

  mounted() {},

  updated() {},
};
</script>

<template>
  <div v-if='confirm.title' style="position: fixed; top: 0px; left: 0px; background: rgba(0, 0, 0, 0.32); width: 100%; height: 100%; backdrop-filter: blur(4px); pointer-events: auto">
    <div style="overflow: hidden; position: absolute; top: 37%; height: 25%; width: 100%">
      <div id="" class="ttblock3" style="position: absolute; width: 25%; left: -12.5%; transform: skew(20deg); height: 100%" />
      <div id="" class="ttblock" style="position: absolute; width: 25%; left: 12.5%; transform: skew(20deg); height: 100%" />
      <div id="" class="ttblock2" style="position: absolute; width: 25%; left: 37.5%; transform: skew(20deg); height: 100%" />
      <div id="" class="ttblock" style="position: absolute; width: 25%; left: 62.5%; transform: skew(20deg); height: 100%" />
      <div id="" class="ttblock3" style="position: absolute; width: 25%; left: 87.5%; transform: skew(20deg); height: 100%" />
    </div>

    <div class="visConfirmMainContent" style="position: absolute;top: 37%;height: 25%;width: 100%;background: rgb(33 33 33);backdrop-filter: blur(8px);overflow: hidden;opacity: 0;">
      <div class="fancybf" style="mix-blend-mode:screen;opacity:0.1;" data-v-ed328d76=""><div style="min-height:100vh;width:100%;background-color:#ffffff;background-image:linear-gradient(to right, #000000 3px, transparent 1px), linear-gradient(to bottom, #000000 3px, transparent 1px);background-size:5px 5px;" data-v-ed328d76=""></div><img src="/public/photo-1691314894350-eb34576b1564.avif" style="position:absolute;left:-242%;top: -334%;width: 343%;filter:contrast(943%) invert(100%) saturate(0) brightness(1);mix-blend-mode:multiply;"  ></div>
      <div class="confirmTxt">
        <div class="confirmTxtHead" style="position: absolute; top: 33%; left: 35%; font-size: 3.6vh; font-family: font5; width: 18%; height: 38%; font-weight: 900; color: rgba(255, 255, 255, 0.5)">
          {{ confirm.title }}
        </div>
        <div  class="confirmTxtHead" style="position: absolute;bottom: 2%;right: 33.2%;font-size: 1.9vh;font-family: font9;color: rgb(100, 100, 100);">AUTOMATED GENERAL NOTICE 2196F3</div>
        <div  class="confirmTxtbody" style="position: absolute;top: 5%;left: 35%;font-size: 0.8vh;font-family: font0;width: 32%;text-align: right;color: rgb(100, 100, 100);">POWERED BY RHODES IALDNAD PHARMACEUTICALS, INC</div>
        <div class="confirmTxtbody" style="position: absolute; top: 10%; left: 35%; font-size: 2vh; font-family: font10; width: 32%; background: white; color: black; mix-blend-mode: screen; padding-left: 0.4%; padding-top: 0.3%; padding-bottom: 0.2%">{{ confirm.msg }}</div>

      </div>
      <div :class="{ confirmRej: confirm.reject, confirmRejDis: !confirm.reject }" style="position: absolute; top: 32%; left: -2%; width: 35%; height: 42%; background: #4a4a4a; overflow: hidden; cursor: pointer" @click="confirm.reject()">
        <div  style="position: absolute;top: -12%;left: -2%;color: rgba(255, 255, 255, 0.23);font-size: 4vh;font-family: font10;font-weight: 900;">REQUEST</div>
        <div  style="position: absolute;top: -8%;left: -4%;color: rgba(255, 255, 255, 0.23);font-size: 10vh;font-family: font10;font-weight: 900;">REJECT</div>
        <div  style="position: absolute; top: -21%; left: 21%; color: rgb(241, 249, 255); font-size: 10vh; font-family: font10; font-weight: 900;">否定</div>
      </div>
      <div :class="{ confirmCheck: confirm.resolve, confirmCheckDis: !confirm.resolve }" style="position: absolute; top: 32%; right: -2%; width: 35%; height: 42%; background: #2196f3; overflow: hidden; cursor: pointer" @click="confirm.resolve()">
        <div style="position: absolute; top: -12%; left: -2%; color: #ffffff3b; font-size: 4vh; font-family: font10; font-weight: 900">REQUEST</div>
        <div style="position: absolute; top: -8%; left: -4%; color: #ffffff3b; font-size: 10vh; font-family: font10; font-weight: 900">CONFIRM</div>
        <div style="position: absolute; top: -21%; left: 21%; color: #f1f9ff; font-size: 10vh; font-family: font10; font-weight: 900">确认</div>
        <!-- <img src="/imgs/affir.png" style="position: absolute; top: 13%; height: 8vh; left: 3%" /> -->
      </div>
    </div>
  </div>
</template>

<style scoped>
.visConfirmMainContent {
  animation-fill-mode: forwards;
  animation-name: visConfirmMainContent;
  animation-duration: 0.3s;
  animation-iteration-count: 1;
  animation-delay: 0.55s;
}

@keyframes visConfirmMainContent {
  0% {
    opacity: 0;
  }

  100% {
    opacity: 1;
  }
}

.ttblock {
  opacity: 1;
  animation-fill-mode: forwards;
  animation-name: ttblock;
  animation-duration: 0.35s;
  animation-iteration-count: 1;
  animation-delay: 0s;
}

.ttblock2 {
  opacity: 1;
  animation-fill-mode: forwards;
  animation-name: ttblock;
  animation-duration: 0.35s;
  animation-iteration-count: 1;
  animation-delay: 0.1s;
}

.ttblock3 {
  opacity: 1;
  animation-fill-mode: forwards;
  animation-name: ttblock;
  animation-duration: 0.35s;
  animation-iteration-count: 1;
  animation-delay: 0.2s;
}

@keyframes ttblock {
  0% {
    background: rgba(255, 255, 255, 0);
  }

  25% {
    background: rgba(255, 255, 255, 1);
  }

  50% {
    background: rgba(255, 255, 255, 0);
  }

  51% {
    background: rgba(0, 0, 0, 0);
  }

  95% {
    background: rgba(0, 0, 0, 0.5);
  }

  99% {
    background: rgba(0, 0, 0, 0);
  }

  100% {
    opacity: 0;
  }
}
.confirmRej {
  filter: drop-shadow(10px 10px 7px rgba(100, 100, 100, 0.5)) brightness(90%);
}

.confirmRej:hover {
  filter: drop-shadow(10px 10px 7px rgba(100, 100, 100, 0.5));
}

.confirmCheck {
  filter: drop-shadow(10px 10px 7px rgba(16, 68, 110, 0.5)) brightness(90%);
}

.confirmCheck:hover {
  filter: drop-shadow(10px 10px 7px rgba(16, 68, 110, 0.5));
}

.confirmRej {
  filter: drop-shadow(10px 10px 7px rgba(100, 100, 100, 0.5)) brightness(90%);
}

.confirmRejDis {
  opacity: 0.1;
}

.confirmCheckDis {
  opacity: 0.1;
}
</style>

