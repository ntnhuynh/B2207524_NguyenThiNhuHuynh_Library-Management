<template>
  <div class="reader-dashboard">
<nav class="navbar navbar-expand-lg custom-navbar">
  <div class="container">

    <!-- Logo -->
    <a
      class="navbar-brand"
      href="#"
      @click.prevent="currentComponent = 'HomePage'"
    >
      <i class="fas fa-graduation-cap me-2"></i>
      Thư viện sách
    </a>

    <!-- Toggle -->
    <button
      class="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarNav"
    >
      <span class="navbar-toggler-icon"></span>
    </button>

    <!-- Menu -->
    <div class="collapse navbar-collapse" id="navbarNav">
      
      <!-- Menu left -->
      <ul class="navbar-nav me-auto gap-2">
        <li class="nav-item" v-for="item in menu" :key="item.name">
          <a
            class="nav-link nav-btn"
            :class="{ active: currentComponent === item.comp }"
            @click="currentComponent = item.comp"
          >
            <i :class="item.icon + ' me-1'"></i> {{ item.name }}
          </a>
        </li>
      </ul>

      <!-- User panel right side -->
      <div class="d-flex align-items-center gap-3">
        <span class="user-chip" @click="currentComponent = 'UserProfile'">
          <i class="fas fa-user-circle me-1"></i>
          {{ currentUser?.hoLot }} {{ currentUser?.ten || "Độc giả" }}
        </span>

        <button class="btn btn-sm btn-danger px-3" @click="handleLogout">
          <i class="fas fa-sign-out-alt me-1"></i> Đăng xuất
        </button>
      </div>

    </div>
  </div>
</nav>


    <div class="container mt-4">
      <component :is="currentComponent"></component>
    </div>
  </div>

  <footer class="footer mt-5">
    <div class="container">
      <div class="row">
        <div class="col-md-4 mb-4">
          <h5>Tổng quan</h5>
          <p>
            Một nơi đọc sách vô cùng tiện lợi, bạn có thể đọc
            trên điện thoại hoặc máy tính. Đọc mọi nơi, mọi lúc bạn muốn.
          </p>
        </div>
        <div class="col-md-4 mb-4">
          <h5>Bảo mật</h5>
          <ul class="list-unstyled">
            <li><a href="#">Quyền riêng tư</a></li>
            <li><a href="#">Điều khoản sử dụng</a></li>
            <li><a href="#">Bảo mật thông tin cá nhân</a></li>
            <li><a href="#">Chính sách Cookie</a></li>
          </ul>
        </div>

        <div class="col-md-4 mb-4">
          <h5>Liên hệ</h5>
          <ul class="list-unstyled">
            <li><i class="fas fa-map-marker-alt me-2"></i> Đại học Cần Thơ</li>
            <li><i class="fas fa-phone me-2"></i> 0915609149</li>
            <li>
              <i class="fas fa-envelope me-2"></i>
              huynhb2207524@student.ctu.edu.vn
            </li>
          </ul>
          <div class="social-links mt-3">
            <a href="#" class="me-3"><i class="fab fa-facebook-f"></i></a>
            <a href="#" class="me-3"><i class="fab fa-twitter"></i></a>
            <a href="#" class="me-3"><i class="fab fa-instagram"></i></a>
            <a
              href="https://github.com/ntnhuynh/B2207524_NguyenThiNhuHuynh_Library-Management.git"
              ><i class="fab fa-github"></i
            ></a>
          </div>
        </div>
      </div>
      <hr />
      <div class="row">
        <div class="col-md-12 text-center">
          <p class="mb-0">
            &copy; Hệ Thống Thư Viện Trực Tuyến.
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
const menu = [
  { name: "Sách", comp: "BookList", icon: "fas fa-book" },
  { name: "Nhà xuất bản", comp: "PublisherList", icon: "fas fa-building" },
  { name: "Tác giả", comp: "AuthorList", icon: "fas fa-user-edit" },
  { name: "Lịch sử mượn", comp: "BorrowHistory", icon: "fas fa-history" },
];

import { ref, computed, watch } from "vue";
import { useStore } from "vuex";
import { useRouter } from "vue-router";
import HomePage from "@/components/reader/HomePage.vue";
import BookList from "@/components/reader/BookList.vue";
import PublisherList from "@/components/reader/PublisherList.vue";
import AuthorList from "@/components/reader/AuthorList.vue";
import BorrowHistory from "@/components/reader/BorrowHistory.vue";
import UserProfile from "@/components/reader/UserProfile.vue";

export default {
  name: "ReaderDashboard",
  components: {
    HomePage,
    BookList,
    PublisherList,
    AuthorList,
    BorrowHistory,
    UserProfile,
  },
  setup() {
    const store = useStore();
    const router = useRouter();

    const currentComponent = ref(
      localStorage.getItem("readerCurrentComponent") || "HomePage"
    );

    watch(currentComponent, (newValue) => {
      localStorage.setItem("readerCurrentComponent", newValue);
    });

    const currentUser = computed(() => store.getters["auth/currentUser"]);

    const handleLogout = async () => {
      await store.dispatch("auth/logout");
      localStorage.removeItem("readerCurrentComponent");
      router.push("/login");
    };

    return { currentComponent, currentUser, handleLogout, menu };
  },
};
</script>

<style scoped>
.custom-navbar {
  background-color: #000000 !important;
  padding: 0.9rem 1rem;
  border-bottom: 3px solid #28a5ff;
}

.navbar-brand {
  font-weight: bold;
  font-size: 1.4rem;
  color: #ffffff !important;
}

.nav-btn {
  border: 2px solid transparent;
  border-radius: 6px;
  padding: 6px 12px;
  margin-right: 6px;
  transition: all 0.25s ease;
  color: white !important;
}

.nav-btn:hover {
  border-color: white;
  background-color: rgba(255, 255, 255, 0.1);
  transform: scale(1.03);
}

.nav-btn.active {
  border-color: #28a5ff;
  background-color: rgba(40, 165, 255, 0.3);
  font-weight: bold;
}

.logout-btn:hover {
  background-color: rgba(255, 0, 0, 0.2) !important;
  border-color: red;
}

.footer {
  background-color: #e1f5fe;
  border-top: 1px solid #b3e5fc;
  padding: 40px 0 20px;
  color: #37474f;
}

.social-links a {
  display: inline-block;
  width: 32px;
  height: 32px;
  line-height: 32px;
  border-radius: 50%;
  background-color: #4fc3f7;
  color: white !important;
  transition: 0.3s;
}

.social-links a:hover {
  background-color: #29b6f6;
  transform: translateY(-2px);
}
.user-chip {
  cursor: pointer;
  padding: 6px 12px;
  background: rgba(255,255,255,0.15);
  border-radius: 6px;
  color: white;
  transition: 0.25s;
}

.user-chip:hover {
  background: rgba(255,255,255,0.25);
  transform: scale(1.03);
}

</style>
