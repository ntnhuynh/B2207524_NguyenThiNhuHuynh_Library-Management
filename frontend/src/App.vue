<template>
  <div class="app-container">
    
    <Toast />

    
    <router-view></router-view>
  </div>
</template>

<script>

import Toast from "@/components/Toast.vue";

export default {
  name: "App", 
  components: {
    Toast, 
  },
};
</script>

<style>

@import "bootstrap/dist/css/bootstrap.min.css";
@import "@fortawesome/fontawesome-free/css/all.min.css";
</style>
