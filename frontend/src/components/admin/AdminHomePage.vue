<template>
  <div class="admin-dashboard">
    <LoadingSpinner v-if="loading" show />

    <!-- HEADER / BANNER -->
    <header class="dashboard-header">
      <div>
        <h2><i class="fas fa-chart-pie"></i> Tổng quan thư viện</h2>
        <p class="subtitle">Theo dõi tình trạng hoạt động & thống kê mượn trả</p>
      </div>

      <button class="btn-refresh" @click="clearError">
        <i class="fas fa-sync"></i> Làm mới
      </button>
    </header>

    <!-- ERROR -->
    <div v-if="error" class="alert alert-danger alert-dismissible fade show">
      {{ error }}
      <button type="button" class="btn-close banner-btn" @click="clearError"></button>
    </div>

    <!-- 🔹 Top stats -->
    <div class="stats-grid">
      <div class="stat-box" v-for="(item, i) in [
        { label:'Tổng sách', value: totalBooks, icon:'fas fa-archive' },
        { label:'Tác giả', value: totalAuthors, icon:'fas fa-feather-alt' },
        { label:'NXB', value: totalPublishers, icon:'fa-solid fa-city' },
        { label:'Đang mượn', value: totalBorrowedBooks, icon:'fa-solid fa-hand-holding' },
      ]" :key="i">
        <i :class="item.icon"></i>
        <div>
          <h3>{{ item.value }}</h3>
          <p>{{ item.label }}</p>
        </div>
      </div>
    </div>

    <!-- Borrow stats -->
    <section>
      <h3 class="section-title">Thống kê mượn trả</h3>

      <div class="stats-grid">
        <div class="stat-box" v-for="(item, i) in borrowStats" :key="i">
          <i :class="item.icon"></i>
          <div>
            <h3>{{ item.value }}</h3>
            <p>{{ item.label }}</p>
            <small>{{ item.sub }}</small>
          </div>
        </div>
      </div>
    </section>

    <!-- Rate + Info -->
    <section class="row mt-4">
      <div class="col-md-6">
        <div class="card">
          <div class="card-header"><h5><i class="fas fa-chart-line"></i> Tỷ lệ trả sách</h5></div>
          <div class="card-body">
            <div class="progress-group">
              <span>Đúng hạn</span>
              <span>{{ onTimeReturnRate }}%</span>
            </div>
            <div class="progress">
              <div class="progress-bar bg-success" :style="{ width: onTimeReturnRate + '%' }"></div>
            </div>

            <div class="progress-group mt-3">
              <span>Trễ hạn</span>
              <span>{{ lateReturnRate }}%</span>
            </div>
            <div class="progress">
              <div class="progress-bar bg-danger" :style="{ width: lateReturnRate + '%' }"></div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-md-6">
        <div class="card">
          <div class="card-header"><h5><i class="fas fa-info-circle"></i> Thống kê nhanh</h5></div>
          <div class="card-body stat-list">
            <div class="stat-row">
              <span>Trung bình phạt/lần:</span><b>{{ formatCurrency(averagePenalty) }}</b>
            </div>
            <div class="stat-row">
              <span>Tổng độc giả:</span><b>{{ totalReaders }}</b>
            </div>
            <div class="stat-row">
              <span>Sách có sẵn:</span><b>{{ availableBooks }}</b>
            </div>
            <div class="stat-row">
              <span>Đang chờ duyệt:</span><b>{{ pendingRequests }}</b>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Overdue books -->
    <section class="mt-5 overdue-section">
      <h3><i class="fas fa-book-dead"></i> Danh sách sách quá hạn</h3>
      <OverdueBook />
    </section>
  </div>
</template>


<script>
import { computed, onMounted } from "vue";
import { useStore } from "vuex";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import { showError } from "@/utils/notifications";
import OverdueBook from "@/components/admin/OverdueBook.vue";

export default {
  name: "AdminHomePage",
  components: {
    LoadingSpinner,
    OverdueBook,
  },
  setup() {
    const store = useStore();

    // Computed properties từ Vuex
    const totalBooks = computed(
      () => store.getters["book/allBooks"]?.length || 0
    );
    const totalAuthors = computed(
      () => store.getters["author/allAuthors"]?.length || 0
    );
    const totalPublishers = computed(
      () => store.getters["publisher/allPublishers"]?.length || 0
    );
    const totalBorrowedBooks = computed(
      () =>
        store.getters["borrow/allBorrowRequests"]?.filter(
          (req) => req.trangThai === "Đã duyệt"
        ).length || 0
    );

    // Thống kê phạt và quá hạn
    const libraryStats = computed(
      () => store.getters["borrow/libraryStatistics"]
    );
    const currentOverdueCount = computed(
      () => libraryStats.value?.soSachDangQuaHan || 0
    );
    const totalOverdueReturns = computed(
      () => libraryStats.value?.tongSoLanTraTre || 0
    );
    const totalPenalty = computed(() => libraryStats.value?.tongTienPhat || 0);
    const totalReturned = computed(
      () => libraryStats.value?.tongSoSachDaTra || 0
    );

    // Thống kê bổ sung
    const totalReaders = computed(() => {
      const requests = store.getters["borrow/allBorrowRequests"];
      const readerIds = new Set(
        requests.map((req) => req.maDocGia?._id).filter(Boolean)
      );
      return readerIds.size;
    });

    const availableBooks = computed(() => {
      const books = store.getters["book/allBooks"];
      return books.reduce((sum, book) => sum + (book.soQuyen || 0), 0);
    });

    const pendingRequests = computed(
      () =>
        store.getters["borrow/allBorrowRequests"]?.filter(
          (req) => req.trangThai === "Chờ duyệt"
        ).length || 0
    );

    // Tỷ lệ trả đúng hạn
    const onTimeReturnRate = computed(() => {
      const totalReturns = totalReturned.value;
      if (totalReturns === 0) return 100;
      const onTimeReturns = totalReturns - totalOverdueReturns.value;
      return Math.round((onTimeReturns / totalReturns) * 100);
    });

    const lateReturnRate = computed(() => {
      return 100 - onTimeReturnRate.value;
    });

    // Trung bình phạt mỗi lần
    const averagePenalty = computed(() => {
      if (totalOverdueReturns.value === 0) return 0;
      return totalPenalty.value / totalOverdueReturns.value;
    });

    const loading = computed(
      () =>
        store.getters["book/isLoading"] ||
        store.getters["author/isLoading"] ||
        store.getters["publisher/isLoading"] ||
        store.getters["borrow/isLoading"]
    );

    const error = computed(
      () =>
        store.getters["book/error"] ||
        store.getters["author/error"] ||
        store.getters["publisher/error"] ||
        store.getters["borrow/error"]
    );

    // Lấy tất cả dữ liệu cần thiết
    const fetchData = async () => {
      try {
        await Promise.all([
          store.dispatch("book/fetchBooks"),
          store.dispatch("author/fetchAuthors"),
          store.dispatch("publisher/fetchPublishers"),
          store.dispatch("borrow/fetchBorrowRequests"),
          store.dispatch("borrow/fetchLibraryStatistics"),
        ]);
      } catch (error) {
        showError(error.message);
      }
    };

    const formatCurrency = (value) => {
      if (!value) return "0 ₫";
      return new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
      }).format(value);
    };

    const clearError = () => {
      store.commit("book/SET_ERROR", null);
      store.commit("author/SET_ERROR", null);
      store.commit("publisher/SET_ERROR", null);
      store.commit("borrow/SET_ERROR", null);
    };

    onMounted(fetchData);

    return {
      totalBooks,
      totalAuthors,
      totalPublishers,
      totalBorrowedBooks,
      currentOverdueCount,
      totalOverdueReturns,
      totalPenalty,
      totalReturned,
      totalReaders,
      availableBooks,
      pendingRequests,
      onTimeReturnRate,
      lateReturnRate,
      averagePenalty,
      loading,
      error,
      formatCurrency,
      clearError,
    };
  },
};
</script>

<style scoped>
.admin-dashboard {
  font-family: "Segoe UI", sans-serif;
  padding-bottom: 40px;
}

/* HEADER */
.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: linear-gradient(120deg,#111,#333);
  color: white;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 30px;
}
.dashboard-header h2 {
  margin-bottom: 4px;
}
.subtitle {
  opacity: 0.8;
  font-size: 0.9rem;
}
.btn-refresh {
  background: white !important;
  color: black !important;
  border: 2px solid white !important;
  padding: 6px 12px;
  border-radius: 7px;
  font-weight: 600;
  transition: .2s;
}
.btn-refresh:hover {
  background: black !important;
  color: white !important;
  transform: translateY(-2px);
}

/* Stats grid layout */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit,minmax(230px,1fr));
  gap: 16px;
  margin-bottom: 32px;
}

.stat-box {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 18px;
  border-radius: 12px;
  background: white;
  border: 1px solid #eee;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  transition: .25s ease;
}
.stat-box:hover {
  transform: translateY(-4px);
  box-shadow: 0 6px 14px rgba(0,0,0,0.12);
}
.stat-box i {
  font-size: 2rem;
  color: #1976d2;
}
.stat-box h3 {
  font-size: 1.6rem;
  margin: 0;
  font-weight: 700;
}
.stat-box small {
  opacity: 0.8;
}

/* Section title */
.section-title {
  font-size: 1.3rem;
  font-weight: 600;
  margin-top: 10px;
  margin-bottom: 15px;
}

/* List rows */
.stat-list .stat-row {
  display: flex;
  justify-content: space-between;
  padding: 6px 4px;
  font-size: 0.95rem;
}

/* Progress alignment */
.progress-group {
  display: flex;
  justify-content: space-between;
  font-size: 0.9rem;
}

/* Overdue */
.overdue-section h3 {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 10px;
}

</style>
