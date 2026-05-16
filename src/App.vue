<script>
import { RouterLink, RouterView } from "vue-router";
import { mapActions, mapState } from "pinia";
import { useUserStore } from "./stores/store";

export default {
  components: {
    //MdEditor,MdPreview
  },
  data() {
    return {
      username: null,
      isIframe: false,
      pageUrl: window.location.href,
      isRotated: false,
    };
  },
  computed: {
    ...mapState(useUserStore, ["selfUsername", "stateDump", "isMobile"]),
  },
  methods: {
    ...mapActions(useUserStore, ["setUsername", "getUsername", 'setMobile']),

    logmein() {
      this.setUsername(this.username);
    },

    handleResize() {
      console.log("aaaa");
      this.isRotated = window.innerWidth < window.innerHeight;
      if (window.innerWidth> window.innerHeight) this.setMobile(false);
    },
  },

  mounted() {
    // if (/MicroMessenger/i.test(navigator.userAgent))
    //   window.location.replace("/alterindex");
    if (window.self !== window.top) {
      this.isIframe = true;
    }
    this.handleResize();
    console.log(this.pageUrl);
    window.addEventListener("resize", this.handleResize);
  },

  watch: {},
};
</script>

<template>
  <div>
    <iframe
      v-if="!isIframe && !isMobile"
      :src="pageUrl"
      :style="{
        transform: isRotated ? 'rotateZ(90deg)' : 'rotateZ(0deg)',
        width: isRotated ? '100vh' : '100vw',
        height: isRotated ? '100vw' : '100vh',
        left: isRotated ? `calc((100vw - 100vh) / 2)` : '0',
        top: isRotated ? `calc((100vh - 100vw) / 2)` : '0',
      }"
      style="background: white; margin: 0; position: absolute; border: 0"
    />

    <div v-if="isIframe && !isMobile" style="background: white; width: 100%; height: 100%; margin: 0; position: absolute; left: 0; top: 0; border: 0">
      <RouterView />
    </div>

    <!-- mobile doesnt need rotation -->
    <div
      v-if="!isIframe && isMobile"

    >
      <RouterView />
    </div>
  </div>
</template>

<style scoped></style>
