<template>
  <div class="admin-dashboard">
    <nav class="navbar navbar-expand-lg custom-navbar">
      <div class="container">
        <!-- Logo -->
        <a
          class="navbar-brand fs-5"
          href="#"
          @click.prevent="currentComponent = 'AdminHomePage'"
        >
          <i class="fas fa-tasks me-2"></i>
Quản lý thư viện
        </a>

        <!-- Menu dropdown -->
        <div class="dropdown ms-3">
          <button
            class="menu-toggle-btn dropdown-toggle"
            type="button"
            data-bs-toggle="dropdown"
          >
            📂 Menu quản trị
          </button>

          <ul class="dropdown-menu">
            <li v-for="(item, index) in navItems" :key="index">
              <a
                class="dropdown-item"
                href="#"
                :class="{ active: currentComponent === item.component }"
                @click.prevent="currentComponent = item.component"
              >
                {{ item.label }}
              </a>
            </li>
          </ul>
        </div>

        <!-- User Action -->
        <div class="ms-auto d-flex align-items-center">
          <span class="nav-link text-white fs-6 me-3">
            Xin chào, {{ currentUser?.hoTenNV || "Nhân viên" }}
          </span>
          <a class="nav-link text-white fs-6" href="#" @click="handleLogout">
            Đăng xuất
          </a>
        </div>
      </div>
    </nav>

    <div class="container mt-4">
      <component :is="currentComponent"></component>
    </div>
  </div>
</template>

<script>
import { ref, computed, watch } from "vue";
import { useStore } from "vuex";
import { useRouter } from "vue-router";

import BookManagement from "@/components/admin/BookManagement.vue";
import PublisherManagement from "@/components/admin/PublisherManagement.vue";
import StaffManagement from "@/components/admin/StaffManagement.vue";
import ReaderManagement from "@/components/admin/ReaderManagement.vue";
import BorrowManagement from "@/components/admin/BorrowManagement.vue";
import AuthorManagement from "@/components/admin/AuthorManagement.vue";
import AdminHomePage from "@/components/admin/AdminHomePage.vue";
import OverdueBook from "@/components/admin/OverdueBook.vue";

const navItems = [
  { label: "Quản lý sách", component: "BookManagement" },
  { label: "Quản lý NXB", component: "PublisherManagement" },
  { label: "Quản lý tác giả", component: "AuthorManagement" },
  { label: "Quản lý nhân viên", component: "StaffManagement" },
  { label: "Quản lý độc giả", component: "ReaderManagement" },
  { label: "Quản lý mượn sách", component: "BorrowManagement" },
];

export default {
  name: "AdminDashboard",
  components: {
    BookManagement,
    PublisherManagement,
    StaffManagement,
    ReaderManagement,
    BorrowManagement,
    AuthorManagement,
    AdminHomePage,
    OverdueBook,
  },
  setup() {
    const store = useStore();
    const router = useRouter();

    const currentComponent = ref(
      localStorage.getItem("adminCurrentComponent") || "AdminHomePage"
    );

    watch(currentComponent, (newValue) => {
      localStorage.setItem("adminCurrentComponent", newValue);
    });

    const currentUser = computed(() => store.getters["auth/currentUser"]);

    const handleLogout = async () => {
      await store.dispatch("auth/logout");
      localStorage.removeItem("adminCurrentComponent");
      router.push("/login");
    };

    return {
      currentComponent,
      currentUser,
      handleLogout,
      navItems,
    };
  },
};
</script>

<style scoped>
.custom-navbar {
  background-color: #000000;
  padding: 0.8rem 1rem;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  border-bottom: 2px solid #444;
}

/* Logo */
.navbar-brand {
  font-weight: bold;
  font-size: 1.4rem;
  color: #ffffff !important;
  padding: 6px 12px;
  border: 2px solid white;
  border-radius: 6px;
  transition: 0.25s;
}

.navbar-brand:hover {
  background: white;
  color: black !important;
}

/* Custom white bordered dropdown button */
.menu-toggle-btn {
  background: transparent;
  color: white;
  border: 2px solid white;
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 0.95rem;
  font-weight: 600;
  transition: 0.25s;
}

.menu-toggle-btn:hover,
.menu-toggle-btn:focus {
  background: white;
  color: black;
}

/* dropdown menu items */
.dropdown-menu .dropdown-item.active {
  background: black !important;
  color: white !important;
  font-weight: 600;
}

.dropdown-menu .dropdown-item:hover {
  background: #222 !important;
  color: white !important;
}

/* responsive toggle icon */
.navbar-toggler {
  border: 2px solid white !important;
}

.navbar-toggler-icon {
  filter: invert(1);
}
</style>
