<template>
  <div class="publisher-list">
    <LoadingSpinner :show="loading" />

    <h2>Danh sách nhà xuất bản</h2>

    <div
      v-if="error"
      class="alert alert-danger alert-dismissible fade show"
      role="alert"
    >
      {{ error }}
      <button type="button" class="btn-close" @click="clearError"></button>
    </div>

    <!-- Tìm kiếm -->
    <div class="row mb-4">
      <div class="col-md-6">
        <div class="input-group">
          <input
            type="text"
            class="form-control"
            v-model="searchTerm"
            placeholder="Tìm kiếm nhà xuất bản theo tên hoặc mã nhà xuất bản"
          />
          <span class="input-group-text">
            <i class="fas fa-search"></i>
          </span>
        </div>
      </div>
    </div>

    <!-- Danh sách NXB -->
    <div class="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
      <div class="col" v-for="publisher in publishers" :key="publisher._id">
        <div class="card h-100 info-card">
          <div class="card-body p-3">
            <h5 class="card-title">
              <i class="fas fa-building me-1"></i> {{ publisher.tenNXB }}
            </h5>
            <p class="card-text small mb-2">
              <span class="text-muted">{{ publisher.maNXB }}</span>
            </p>
            <p class="card-text small mb-2">
              <strong>Địa chỉ:</strong> {{ publisher.diaChi }}
            </p>
            <p class="card-text small mb-2">
              <strong>Số sách: </strong>
              <span class="badge">
                <i class="fas fa-book me-1"></i>
                {{ getPublisherBookCount(publisher._id) }}
              </span>
            </p>
          </div>
          <div class="card-footer p-3">
            <button
              class="btn btn-primary btn-sm w-100"
              @click="showPublisherBooks(publisher)"
            >
              <i class="fas fa-book me-1"></i>
              Xem danh sách sách
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Books -->
    <div class="modal" tabindex="-1" :class="{ 'd-block': showBooksModal }">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">
              <i class="fas fa-building me-2"></i>
              Sách của {{ selectedPublisher?.tenNXB }}
            </h5>
            <button
              type="button"
              class="btn-close"
              @click="closeBooksModal"
            ></button>
          </div>
          <div class="modal-body">
            <div class="table-responsive">
              <table class="table table-striped">
                <thead>
                  <tr>
                    <th>Mã sách</th>
                    <th>Tên sách</th>
                    <th>Năm xuất bản</th>
                    <th>Số quyển</th>
                    <th>Đơn giá</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="book in publisherBooks" :key="book._id">
                    <td>{{ book.maSach }}</td>
                    <td>{{ book.tenSach }}</td>
                    <td>{{ book.namXuatBan }}</td>
                    <td>
                      <span
                        :class="{
                          'text-danger fw-bold': book.soQuyen === 0,
                          'text-warning fw-bold':
                            book.soQuyen > 0 && book.soQuyen < 3,
                          'text-success': book.soQuyen >= 3,
                        }"
                        >{{ book.soQuyen }}</span
                      >
                      <br />
                      <small class="text-muted" v-if="book.soQuyen < 3">
                        {{ book.soQuyen === 0 ? "Hết sách" : "Sắp hết sách" }}
                      </small>
                    </td>
                    <td>{{ formatCurrency(book.donGia) }}</td>
                  </tr>
                  <tr v-if="publisherBooks.length === 0">
                    <td colspan="5" class="text-center">Không có sách nào</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="modal-backdrop fade show" v-if="showBooksModal"></div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from "vue";
import { useStore } from "vuex";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import { showError } from "@/utils/notifications";

export default {
  name: "PublisherList",
  components: { LoadingSpinner },
  setup() {
    const store = useStore();
    const searchTerm = ref("");
    const showBooksModal = ref(false);
    const selectedPublisher = ref(null);

    const loading = computed(() => store.getters["publisher/isLoading"]);
    const error = computed(() => store.getters["publisher/error"]);
    const allPublishers = computed(
      () => store.getters["publisher/allPublishers"]
    );
    const allBooks = computed(() => store.getters["book/allBooks"]);

    const publishers = computed(() => {
      if (!searchTerm.value) return allPublishers.value;
      const search = searchTerm.value.toLowerCase();
      return allPublishers.value.filter(
        (pub) =>
          pub.tenNXB.toLowerCase().includes(search) ||
          pub.maNXB.toLowerCase().includes(search)
      );
    });

    const publisherBooks = computed(() => {
      if (!selectedPublisher.value) return [];
      return allBooks.value.filter(
        (book) => book.maNXB?._id === selectedPublisher.value._id
      );
    });

    const getPublisherBookCount = (publisherId) => {
      return allBooks.value.filter((book) => book.maNXB?._id === publisherId)
        .length;
    };

    const formatCurrency = (value) => {
      return new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
      }).format(value);
    };

    const showPublisherBooks = (publisher) => {
      selectedPublisher.value = publisher;
      showBooksModal.value = true;
    };

    const closeBooksModal = () => {
      showBooksModal.value = false;
      selectedPublisher.value = null;
    };

    const clearError = () => {
      store.commit("publisher/SET_ERROR", null);
    };

    onMounted(async () => {
      try {
        await Promise.all([
          store.dispatch("publisher/fetchPublishers"),
          store.dispatch("book/fetchBooks"),
        ]);
      } catch (error) {
        showError(error);
      }
    });

    return {
      publishers,
      loading,
      error,
      searchTerm,
      showBooksModal,
      selectedPublisher,
      publisherBooks,
      clearError,
      showPublisherBooks,
      closeBooksModal,
      getPublisherBookCount,
      formatCurrency,
    };
  },
};
</script>

<style scoped>
/* Publisher Card Styles */
/* Card publisher */
.info-card {
  max-width: 320px;
  margin: auto;
  border-radius: 10px;
  border: 1px solid #eceff1;
  background: linear-gradient(180deg, #ffffff, #fafbfd);
  transition: 0.25s ease;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
}

.info-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08);
}

/* Title */
.card-title {
  font-size: 1.05rem;
  font-weight: 600;
  color: #3f51b5;
  text-align: left;
  line-height: 1.4;
}

/* Badge */
.badge {
  background: #7e57c2 !important;
  font-size: 0.75rem;
  padding: 4px 10px;
  border-radius: 6px;
}

/* Input style */
.input-group {
  max-width: 460px;
}

.form-control {
  border-radius: 6px;
  border: 1px solid #d0d7dd;
  font-size: 0.9rem;
  transition: 0.2s;
}

.form-control:focus {
  border-color: #9575cd;
  box-shadow: 0 0 0 2px rgba(149, 117, 205, 0.15);
}

.input-group-text {
  background: white;
  border-left: none;
  color: #7367f0;
}

/* Button */
.btn-primary {
  background: linear-gradient(135deg, #7e57c2, #673ab7);
  border: none;
  border-radius: 6px;
  padding: 7px 12px;
  font-size: 0.85rem;
  font-weight: 500;
  transition: 0.2s;
}

.btn-primary:hover:not(:disabled) {
  background: linear-gradient(135deg, #673ab7, #512da8);
  transform: translateY(-1px);
}

/* Modal */
.modal {
  background: rgba(0, 0, 0, 0.5);
}

.modal-content {
  border-radius: 12px;
  overflow: hidden;
}

.modal-header {
  background: linear-gradient(120deg, #ede7f6, #d1c4e9);
  color: #512da8;
}

.table thead th {
  background: #ece8ff;
  color: #5e35b1;
  font-weight: 600;
}

.table-striped > tbody > tr:nth-child(odd) {
  background: #f6f3ff;
}

/* Status colors giống nhưng tone pastel hơn */
.text-danger {
  font-weight: bold;
  background: rgba(244, 67, 54, 0.08);
  color: #c62828 !important;
}

.text-warning {
  background: rgba(255, 193, 7, 0.08);
  color: #fb8c00 !important;
}

.text-success {
  color: #2e7d32 !important;
}
</style>
