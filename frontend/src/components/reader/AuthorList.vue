<template>
  <div class="author-list">
    <LoadingSpinner :show="loading" />

    <h2>Danh sách tác giả</h2>

    <!-- Error Alert -->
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
            placeholder="Tìm kiếm tác giả theo tên hoặc mã tác giả"
          />
          <span class="input-group-text">
            <i class="fas fa-search"></i>
          </span>
        </div>
      </div>
    </div>

    <!-- Danh sách tác giả -->
    <div class="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
      <div class="col" v-for="author in authors" :key="author._id">
        <div class="card h-100 info-card">
          <div class="card-body p-3">
            <h5 class="card-title">
              <i class="fas fa-feather-alt me-2"></i> {{ author.tenTacGia }}
            </h5>
            <p class="card-text small mb-2">
              <span class="text-muted">{{ author.maTacGia }}</span>
            </p>
            <p class="card-text small mb-2">
              <strong>Số sách: </strong>
              <span class="badge bg-primary">{{
                getAuthorBookCount(author._id)
              }}</span>
            </p>
          </div>
          <div class="card-footer p-3">
            <button
              class="btn btn-primary btn-sm w-100"
              @click="showAuthorBooks(author)"
            >
              <i class="fas fa-book me-1"></i>
              Xem danh sách sách
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal xem sách của tác giả -->
    <div class="modal" tabindex="-1" :class="{ 'd-block': showBooksModal }">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">
              <i class="fas fa-user-edit me-2"></i>
              Sách của {{ selectedAuthor?.tenTacGia }}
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
                    <th>Nhà xuất bản</th>
                    <th>Năm xuất bản</th>
                    <th>Số quyển</th>
                    <th>Đơn giá</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="book in authorBooks" :key="book._id">
                    <td>{{ book.maSach }}</td>
                    <td>{{ book.tenSach }}</td>
                    <td>{{ book.maNXB?.tenNXB }}</td>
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
                  <tr v-if="authorBooks.length === 0">
                    <td colspan="6" class="text-center">Không có sách nào</td>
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
  name: "AuthorList",
  components: { LoadingSpinner },
  setup() {
    const store = useStore();
    const searchTerm = ref("");
    const showBooksModal = ref(false);
    const selectedAuthor = ref(null);

    const loading = computed(() => store.getters["author/isLoading"]);
    const error = computed(() => store.getters["author/error"]);
    const allAuthors = computed(() => store.getters["author/allAuthors"]);
    const allBooks = computed(() => store.getters["book/allBooks"]);

    const authors = computed(() => {
      if (!searchTerm.value) return allAuthors.value;
      const search = searchTerm.value.toLowerCase();
      return allAuthors.value.filter(
        (author) =>
          author.tenTacGia.toLowerCase().includes(search) ||
          author.maTacGia.toLowerCase().includes(search)
      );
    });

    const authorBooks = computed(() => {
      if (!selectedAuthor.value) return [];
      return allBooks.value.filter(
        (book) => book.maTacGia?._id === selectedAuthor.value._id
      );
    });

    const getAuthorBookCount = (authorId) => {
      return allBooks.value.filter((book) => book.maTacGia?._id === authorId)
        .length;
    };

    const formatCurrency = (value) => {
      return new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
      }).format(value);
    };

    const showAuthorBooks = (author) => {
      selectedAuthor.value = author;
      showBooksModal.value = true;
    };

    const closeBooksModal = () => {
      showBooksModal.value = false;
      selectedAuthor.value = null;
    };

    const clearError = () => {
      store.commit("author/SET_ERROR", null);
    };

    onMounted(async () => {
      try {
        await Promise.all([
          store.dispatch("author/fetchAuthors"),
          store.dispatch("book/fetchBooks"),
        ]);
      } catch (err) {
        showError(err.message);
      }
    });

    return {
      authors,
      loading,
      error,
      searchTerm,
      showBooksModal,
      selectedAuthor,
      authorBooks,
      showAuthorBooks,
      closeBooksModal,
      getAuthorBookCount,
      formatCurrency,
      clearError,
    };
  },
};
</script>

<style scoped>
/* --- Layout wrapper padding --- */
.author-list {
  padding-top: 10px;
}

/* ===== CARD DESIGN ===== */
.info-card {
  max-width: 320px;
  margin: 0 auto;
  border-radius: 14px;
  overflow: hidden;
  border: none;
  background: white;
  position: relative;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.06);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.info-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 30px rgba(25, 118, 210, 0.18);
}

/* Decorative top highlight */
.info-card::before {
  content: "";
  width: 100%;
  height: 6px;
  background: linear-gradient(90deg, #03a9f4, #0288d1);
  position: absolute;
  top: 0;
  left: 0;
}

/* Card title */
.card-title {
  font-size: 1.12rem;
  font-weight: 600;
  color: #0d47a1;
  margin-bottom: 0.5rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* meta text */
.small {
  font-size: 0.86rem;
  opacity: 0.85;
}

/* badge effect */
.badge {
  background: linear-gradient(135deg, #1976d2, #0d47a1) !important;
  padding: 5px 10px;
  border-radius: 6px;
  font-size: 0.78rem;
  font-weight: 600;
  color: white;
  box-shadow: 0 1px 6px rgba(33, 150, 243, 0.5);
  transition: 0.2s ease;
}

.info-card:hover .badge {
  transform: scale(1.12);
}

/* footer button area */
.card-footer {
  background: rgba(240, 248, 255, 0.8);
  border-top: 1px solid rgba(0, 0, 0, 0.05);
}

/* ===== SEARCH INPUT ===== */
.input-group {
  max-width: 520px;
}

.form-control {
  border: 1px solid #cfddee;
  border-right: none;
  border-radius: 6px 0 0 6px;
  font-size: 0.92rem;
  transition: 0.2s ease;
}

.input-group-text {
  background: white;
  border: 1px solid #cfddee;
  border-left: none;
  border-radius: 0 6px 6px 0;
  color: #607d8b;
  transition: 0.25s;
}

.form-control:focus {
  border-color: #0288d1;
  box-shadow: 0 0 0 3px rgba(2, 136, 209, 0.15);
}

.form-control:focus + .input-group-text {
  color: #0288d1;
  border-color: #0288d1;
}

/* ===== BUTTON ===== */
.btn-primary {
  background: #000000;
  border: none;
  border-radius: 8px;
  padding: 9px 14px;
  font-size: 0.88rem;
  font-weight: 500;
  transition: 0.2s;
}

.btn-primary:hover:not(:disabled) {
  background: #240b91ff;
  transform: translateY(-2px);
}

/* ===== MODAL ===== */
.modal {
  background-color: rgba(0, 0, 0, 0.55);
}

.modal-content {
  border-radius: 14px;
  overflow: hidden;
  border: none;
  animation: fadeUp 0.25s ease;
  background: linear-gradient(180deg, white, #f8fbff);
}

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(25px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* modal header gradient */
.modal-header {
  background: linear-gradient(135deg, #bbdefb, #64b5f6);
  color: #0d47a1;
  border-bottom: none;
  font-weight: 600;
}

/* ===== TABLE ===== */
.table thead th {
  background: #000000ff;
  color: rgb(255, 255, 255);
  font-weight: 600;
  text-transform: uppercase;
  font-size: 0.82rem;
  letter-spacing: 0.5px;
}

.table-striped > tbody > tr:nth-child(odd) {
  background-color: #f2f8ff;
}

/* stock colors */
.text-danger {
  font-weight: 700;
  background: rgba(244, 67, 54, 0.1);
  color: #d32f2f !important;
  padding: 2px 6px;
  border-radius: 5px;
}

.text-warning {
  background: rgba(255, 193, 7, 0.18);
  color: #ef6c00 !important;
  padding: 2px 6px;
  border-radius: 5px;
}

.text-success {
  color: #2e7d32 !important;
  font-weight: 600;
}

/* common muted text */
.text-muted {
  color: #000000ff !important;
}
</style>
