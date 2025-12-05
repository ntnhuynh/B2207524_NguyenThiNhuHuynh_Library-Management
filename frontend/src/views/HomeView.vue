<template>
  <div class="home-wrapper">
    <!-- Background full black -->
    <div class="background"></div>

    <!-- Main image/video area -->
    <div class="image-container">
      <video class="bg-video" autoplay muted loop playsinline>
        <source
          src="../assets/4873467-uhd_4096_2160_25fps.mp4"
          type="video/mp4"
        />
      </video>

      <!-- Overlay content -->
      <div class="overlay">
        <h1>Hệ thống quản lý thư viện</h1>
        <p>Chào mừng bạn đã đến với thư viện trực tuyến</p>

        <p class="desc">
          Khám phá kho tàng tri thức phong phú với hàng ngàn cuốn sách đa dạng.
          Đăng ký để sử dụng ứng dụng, dễ dàng tìm kiếm và mượn những cuốn sách
          yêu thích của bạn nào.
        </p>

        <div class="actions">
          <router-link to="/login" class="btn-primary">
            <i class="fas fa-user"></i>
            Đăng nhập
          </router-link>
          <router-link to="/register" class="btn-secondary">
            <i class="fas fa-user-plus"></i>
            Đăng ký
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "HomeView",
};
</script>

<style scoped>
* {
  box-sizing: border-box;
}

.home-wrapper {
  position: relative;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
}

/* Black background layer */
.background {
  position: absolute;
  inset: 0;
  background: black;
  z-index: 1;
}

/* Video container */
.image-container {
  position: relative;
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  z-index: 2;
}

.bg-video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.35);
}

/* Overlay content */
.overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 90%;
  max-width: 600px;
  text-align: center;
  color: white;
  z-index: 3;
}

.overlay h1 {
  font-size: 2.8rem;
  font-weight: 700;
  margin-bottom: 10px;
}

.overlay p {
  font-size: 1.2rem;
  margin-bottom: 10px;
}

.desc {
  font-size: 1rem;
  opacity: 0.9;
  margin: 15px 0 25px 0;
  line-height: 1.5;
}

/* Buttons container */
.actions {
  display: flex;
  justify-content: center;
  gap: 15px;
  margin-top: 20px;
}

/* Buttons */
.btn-primary,
.btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 26px;
  border-radius: 10px;
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: 0.3s ease;
}

/* Primary button */
.btn-primary {
  background: #29b6f6;
  color: white;
}

.btn-primary:hover {
  transform: translateY(-2px);
}

/* Secondary button white-bordered */
.btn-secondary {
  background: transparent;
  border: 2px solid white;
  color: white;
}

.btn-secondary:hover {
  background: white;
  color: black;
  transform: translateY(-2px);
}
</style>
