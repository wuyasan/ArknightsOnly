<script>
import { mapActions, mapState } from "pinia";
import { useUserStore } from "../stores/store";
import mainMenu from "../components/mainMenu.vue"; // Adjust the path if necessary
import location from "./location.vue";
import welcome from "./welcomePage.vue";
import informationPage from "./informationPage.vue";
import mobilewelcome from "./mobile_welcome.vue";

import visloading from "../components/visLoading.vue";
import visConfirmation from "../components/visConfirmation.vue";
//const text = ref('# Hello Editor');

export default {
  components: {
    mobilewelcome,
    visConfirmation,
    informationPage,
    welcome,
    visloading,
  },

  data() {
    return {};
  },

  computed: {
    ...mapState(useUserStore, ["stateDump", "currentwindow", 'isMobile']),
  },

  methods: {
    ...mapActions(useUserStore, ["login", 'unlockAudio', 'setBgm']),
    startAudio() {
      this.unlockAudio().then(() => {
         this.setBgm('indust');
       });
    },
  },

  mounted() {
       
  },

  updated() {},
};
</script>
<style>
</style>
<template>
  <div @click='startAudio' class="main" style="position: absolute; height: 100%; width: 100%; overflow: hidden">
    <div v-if="false"  class="init" style="position: absolute; left: 0px; right: 0px; width: 100vw; height: 100vh; background: #494949; perspective: 50vh; transform-style: preserve-3d">
      <div class="screen" style="position: absolute; width: 100%; height: 100%; transform: rotateY(-8.6deg) translateZ(19vh); transform-style: preserve-3d">
        <pre class="screen1" style="position: absolute; color: white; transform: translateY(39vh); filter: drop-shadow(3vh 1vh 0.3vh rgba(255, 255, 255, 1))">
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
[2623521.681503] systemd[1]: Starting systemd-udevd.service - Rule-based Manager for Device Events and Files...</pre
        > a
        <div class="screen2" style="position: absolute; color: white; transform: translateZ(2vh) translateY(32vh); filter: drop-shadow(5px 5px 10px rgba(255, 255, 255, 1))">
          <div style="position: absolute; width: 50vw; background: white; height: 0.1vh">
            <div style="position: absolute; width: 50vw; left: 50vw; height: 0.1vh; border-top: 0.1vh dotted #ffffff; /* height: 100px; */"></div>
          </div>
          <div style="position: absolute; width: 0.1vw; background: #ffffff; height: 113.2vh; right: -49vw; top: -110vh"><div style="position: absolute; width: 0.1vw; background: #ffffff14; height: 113.2vh; /* right: -49vw; */ top: 45vh"></div></div>
        </div>
        <div class="screen3" style="position: absolute; color: white; transform: translateZ(15vh) translateY(32vh); filter: drop-shadow(5px 5px 10px rgba(255, 255, 255, 1))">
          <div
            style="
              position: absolute;
              width: 50vw;
              background: white;
              height: 0.1vh; /* Makes the div inline but allows dimensions */
              display: inline-grid;
              padding: 20px;

              /* Creates the dotted pattern */
              background-image: radial-gradient(circle, #ccc 1px, transparent 1px);
              background-size: 2vh 2vh; /* Spacing between dots */

              /* Optional: standard border to define edges */
              /* border: 1px solid #eee; */
            "
          ></div>
        </div>
        <div class="screen4" style="position: absolute; color: white; transform: translateZ(-2vh) translateY(50vh) translateX(53vw); filter: drop-shadow(5px 5px 10px rgba(255, 255, 255, 1))">
          <div
            style="
              position: absolute;
              width: 50vw;
              /* background:white; */
              height: 9.1vh; /* Makes the div inline but allows dimensions */
              display: inline-grid;
              padding: 20px;

              /* Creates the dotted pattern */
              background-image: radial-gradient(circle, #ccc 1px, transparent 1px);
              background-size: 2vh 2vh; /* Spacing between dots */

              /* Optional: standard border to define edges */
              /* border: 1px solid #eee; */
            "
          ></div>
        </div>
        <div class="screen5" style="position: absolute; color: white; transform: translateZ(16vh) translateY(39vh) translateX(53vw); filter: drop-shadow(5px 5px 10px rgba(255, 255, 255, 1))">
          <div
            style="
              width: 11vw;
              height: 29vh;
              background-color: #00000000;
              background-image: linear-gradient(to right, rgba(255, 255, 255, 0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.18) 1px, transparent 1px);
              background-size: 40px 40px;
              /* top:-4vh; */
            "
          ></div>
        </div>
      </div>
    </div>

    <!-- <location /> -->
    <welcome v-if="!isMobile" /> 
    <mobilewelcome v-if="isMobile" />
    <visConfirmation />
    <visloading />
    
  </div>
</template>