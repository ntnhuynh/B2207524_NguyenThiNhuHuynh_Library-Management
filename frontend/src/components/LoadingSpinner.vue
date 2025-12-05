<template>
  <div class="loading-overlay" v-if="show">
    <div class="spinner-border text-primary" role="status">
      <span class="visually-hidden">Loading...</span>
    </div>
  </div>
</template>

<script>
export default {
  name: "LoadingSpinner",

  props: {
    show: {
      type: Boolean,
      default: false, 
    },
  },
};
</script>

<style scoped>
.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;

  /* Màu nền mờ trắng để làm nổi bật spinner */
  background: rgba(255, 255, 255, 0.8);

  /* Căn giữa spinner */
  display: flex;
  justify-content: center;
  align-items: center;

  /* Đảm bảo hiển thị trên mọi lớp khác */
  z-index: 9999;
}
</style>
