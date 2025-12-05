<template>
  <div class="book-list container">
    <LoadingSpinner :show="loading" />

    <!-- Header -->
    <div
      class="page-header d-flex justify-content-between align-items-center mb-4"
    >
      <h2 class="title">Danh sách sách</h2>
    </div>

    <!-- Error -->
    <div v-if="error" class="alert alert-danger alert-dismissible fade show">
      {{ error }}
      <button type="button" class="btn-close" @click="clearError"></button>
    </div>

    <!-- Modal -->
    <div class="custom-modal" v-if="showConfirmModal">
      <div class="modal-content-box">
        <h5>Xác nhận mượn sách</h5>
        <p>
          Bạn muốn mượn <strong>{{ selectedBook?.tenSach }}</strong
          >?
        </p>

        <div class="d-flex justify-content-end gap-2">
          <button class="btn btn-light" @click="closeConfirmModal">Hủy</button>
          <button
            class="btn btn-primary"
            :disabled="loading"
            @click="handleConfirmBorrow"
          >
            {{ loading ? "Đang xử lý..." : "Mượn sách" }}
          </button>
        </div>
      </div>
    </div>
    <div class="modal-backdrop fade show" v-if="showConfirmModal"></div>

    <!-- Search -->
    <div class="search-box mb-4">
      <div class="input-wrapper">
        <i class="fas fa-search search-icon"></i>
        <input
          type="text"
          class="search-input"
          v-model="searchTerm"
          placeholder="Tìm sách theo tên, mã sách, tác giả, NXB..."
        />
      </div>
    </div>

    <!-- List -->
    <div class="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-4">
      <div v-for="book in books" :key="book._id" class="col">
        <div class="book-card">
          <div class="img-wrap">
            <img
              :src="`${API_URL}/${
                book.imagePath || 'uploads/default-book.jpg'
              }`"
              @error="handleImageError"
            />
          </div>

          <div class="content">
            <h6 class="book-title">{{ book.tenSach }}</h6>
            <div class="info">
              <small>Mã: {{ book.maSach }}</small>
              <small>NXB: {{ book.maNXB?.tenNXB || "N/A" }}</small>
              <small>Năm: {{ book.namXuatBan }}</small>
              <small
                >Tác giả: {{ book.maTacGia?.tenTacGia || "Không rõ" }}</small
              >
              <small>Nguồn: {{ book.nguonGoc }}</small>
            </div>

            <div class="stock">
              <span
                :class="{
                  red: book.soQuyen === 0,
                  yellow: book.soQuyen > 0 && book.soQuyen < 3,
                  green: book.soQuyen >= 3,
                }"
                >Còn {{ book.soQuyen }}</span
              >
              <small v-if="book.soQuyen < 3" class="note">
                {{ book.soQuyen === 0 ? "hết sách" : "sắp hết" }}
              </small>
            </div>
          </div>

          <div class="footer">
            <button
              class="btn btn-primary w-100"
              :disabled="book.soQuyen === 0 || loading"
              @click="borrowBook(book._id)"
            >
              {{ loading ? "Đang xử lý..." : "Mượn sách" }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, computed, getCurrentInstance } from "vue";
import { useStore } from "vuex";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import { showSuccess, showError } from "@/utils/notifications";

export default {
  name: "BookList",
  components: { LoadingSpinner },
  setup() {
    const { proxy } = getCurrentInstance();
    const error = ref(null);
    const loading = ref(false);
    const searchTerm = ref("");
    const selectedBook = ref(null);
    const selectedBookId = ref(null);
    const showConfirmModal = ref(false);
    const store = useStore();
    const API_URL = import.meta.env.VITE_API_IMAGE_URL;
    const allBooks = computed(() => store.getters["book/allBooks"]);

    const books = computed(() => {
      if (!searchTerm.value) return allBooks.value;

      const search = searchTerm.value.toLowerCase().trim();
      return allBooks.value.filter(
        (book) =>
          book.tenSach.toLowerCase().includes(search) ||
          book.maSach.toLowerCase().includes(search) ||
          book.maNXB?.tenNXB.toLowerCase().includes(search) ||
          book.nguonGoc.toLowerCase().includes(search) ||
          (book.maTacGia?.tenTacGia &&
            book.maTacGia.tenTacGia.toLowerCase().includes(search))
      );
    });

    const fetchBooks = async () => {
      try {
        loading.value = true;
        await store.dispatch("book/fetchBooks");
        // books.value = store.getters['book/allBooks'];
      } catch (err) {
        error.value = err.message;
        console.error("Error fetching books:", err);
      } finally {
        loading.value = false;
      }
    };

    const borrowBook = (bookId) => {
      selectedBook.value = books.value.find((book) => book._id === bookId);
      selectedBookId.value = bookId;
      showConfirmModal.value = true;
    };

    const closeConfirmModal = () => {
      showConfirmModal.value = false;
      selectedBookId.value = null;
      selectedBook.value = null;
    };

    const handleConfirmBorrow = async () => {
      try {
        loading.value = true;
        await store.dispatch(
          "borrow/createBorrowRequest",
          selectedBookId.value
        );
        proxy.$toast.show(
          "Yêu cầu mượn sách đã được gửi. Vui lòng chờ quản lý duyệt!",
          "success"
        );
        closeConfirmModal();
        await fetchBooks();
      } catch (error) {
        proxy.$toast.show(
          error.response?.data?.message || "Có lỗi xảy ra",
          "danger"
        );
      } finally {
        loading.value = false;
      }
    };

    const clearError = () => {
      error.value = null;
      store.commit("book/SET_ERROR", null);
    };

    const handleImageError = (event) => {
      event.target.src = `${API_URL}/uploads/default-book.jpg`;
    };

    onMounted(fetchBooks);

    return {
      books,
      loading,
      error,
      searchTerm,
      borrowBook,
      showConfirmModal,
      closeConfirmModal,
      handleConfirmBorrow,
      selectedBook,
      clearError,
      handleImageError,
      API_URL,
    };
  },
};
</script>

<style scoped>
.container {
  max-width: 1250px;
}

.page-header .title {
  font-weight: 600;
}

.custom-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1055;
}

.modal-content-box {
  background: white;
  padding: 20px;
  border-radius: 10px;
  width: 350px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25);
}

.search-box {
  display: flex;
  justify-content: center;
}

.input-wrapper {
  position: relative;
  width: 100%;
  max-width: 450px;
}

.search-input {
  width: 100%;
  padding: 10px 40px 10px 15px;
  border-radius: 8px;
  border: 1px solid #d0d7df;
  font-size: 0.95rem;
  outline: none;
  transition: all 0.25s;
}

.search-input:focus {
  border-color: #03a9f4;
  box-shadow: 0 0 0 2px rgba(3, 169, 244, 0.25);
}

.search-icon {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: gray;
}

.book-card {
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  overflow: hidden;
  background: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  transition: all 0.25s ease;
}

.book-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);
}

.img-wrap {
  height: 200px;
  background: #f2f6f9;
  overflow: hidden;
}

.img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.content {
  padding: 12px 14px;
}

.book-title {
  font-weight: 600;
  font-size: 0.95rem;
  margin-bottom: 6px;
  min-height: 38px;
}

.info small {
  display: block;
  color: #616161;
}

.stock {
  margin-top: 5px;
}

.stock span {
  font-weight: 600;
}

.stock .red {
  color: #d32f2f;
}
.stock .yellow {
  color: #f57c00;
}
.stock .green {
  color: #2e7d32;
}

.stock .note {
  font-size: 0.7rem;
  color: gray;
}

.footer {
  padding: 12px;
  border-top: 1px solid #e0e0e0;
}

.btn-primary {
  background: #000000;
  border: none;
  transition: all 0.25s;
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-1px);
  background: #7b7676ff;
}
</style>
