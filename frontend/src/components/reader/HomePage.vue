<template>
  <div class="home-page">
    <LoadingSpinner :show="loading" />

    <!-- Hero Section -->
    <section class="hero py-5 text-center">
      <div class="container">
        <h1 class="display-5 fw-bold mb-3">Chào mừng đến với thư viện online</h1>
        <p class="lead">Khám phá kho tri thức mọi lúc mọi nơi</p>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="stats py-5">
      <div class="container">
        <div class="row g-4 justify-content-center">

          <div class="col-md-3 col-sm-6">
            <div class="stat-box">
              <i class="fas fa-book"></i>
              <h3>{{ totalBooks }}</h3>
              <p>Số lượng sách</p>
            </div>
          </div>

          <div class="col-md-3 col-sm-6">
            <div class="stat-box">
              <i class="fas fa-building"></i>
              <h3>{{ totalPublishers }}</h3>
              <p>Nhà xuất bản</p>
            </div>
          </div>

          <div class="col-md-3 col-sm-6">
            <div class="stat-box">
              <i class="fas fa-user-edit"></i>
              <h3>{{ totalAuthors }}</h3>
              <p>Tác giả</p>
            </div>
          </div>

          <div class="col-md-3 col-sm-6">
            <div class="stat-box">
              <i class="fas fa-book-reader"></i>
              <h3>{{ approvedBooks }}</h3>
              <p>Sách đã mượn</p>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features py-5">
      <div class="container">
        <h2 class="text-center mb-5 fw-bold">Tính năng của thư viện</h2>

        <div class="row g-4">
          <div class="col-md-6">
            <div class="feature-card">
              <i class="fas fa-search"></i>
              <h5>Tìm sách</h5>
              <p>Tìm kiếm nhanh theo tên, mã sách,...</p>
            </div>
          </div>

          <div class="col-md-6">
            <div class="feature-card">
              <i class="fas fa-book-open"></i>
              <h5>Mượn sách</h5>
              <p>Mượn sách dễ dàng, nhanh chóng</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>


<script>
import { ref, onMounted, computed } from "vue";
import { useStore } from "vuex";
import LoadingSpinner from "@/components/LoadingSpinner.vue";

export default {
  name: "HomePage",
  components: {
    LoadingSpinner,
  },
  setup() {
    const store = useStore();
    const totalBooks = computed(() => store.getters["book/allBooks"].length);
    const totalPublishers = computed(
      () => store.getters["publisher/allPublishers"].length
    );
    const totalAuthors = computed(
      () => store.getters["author/allAuthors"].length
    );
    const approvedBooks = computed(() => {
      return store.getters["borrow/borrowHistory"].filter(
        (item) => item.trangThai === "Đã duyệt"
      ).length;
    });

    onMounted(async () => {
      await Promise.all([
        store.dispatch("book/fetchBooks"),
        store.dispatch("publisher/fetchPublishers"),
        store.dispatch("borrow/fetchBorrowHistory"),
        store.dispatch("author/fetchAuthors"),
      ]);
    });

    return {
      totalBooks,
      totalPublishers,
      approvedBooks,
      totalAuthors,
    };
  },
};
</script>

<style scoped>
/* Hero banner */
.hero {
  background: linear-gradient(135deg, #64b5f6 0%, #1976d2 100%);
  color: white;
  border-radius: 0 0 25px 25px;
}

/* Stats Cards */
.stat-box {
  background: white;
  padding: 25px;
  border-radius: 16px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.05);
  transition: 0.3s;
  text-align: center;
  border: 1px solid rgba(25,118,210,0.1);
}

.stat-box i {
  font-size: 2rem;
  color: #1976d2;
  margin-bottom: 10px;
}

.stat-box h3 {
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 5px;
}

.stat-box:hover {
  transform: translateY(-6px);
  box-shadow: 0 8px 20px rgba(25,118,210,0.2);
}

/* Feature Cards */
.feature-card {
  background: white;
  padding: 30px;
  border-radius: 14px;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  border: 1px solid rgba(25,118,210,0.1);
  box-shadow: 0 4px 12px rgba(79,195,247,0.06);
  transition: 0.3s ease;
}

.feature-card i {
  font-size: 1.8rem;
  color: #1976d2;
}

.feature-card h5 {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 600;
}

.feature-card p {
  margin: 0;
  color: #607d8b;
}

.feature-card:hover {
  transform: translateX(6px);
  box-shadow: 0 8px 18px rgba(25,118,210,0.2);
}

</style>
