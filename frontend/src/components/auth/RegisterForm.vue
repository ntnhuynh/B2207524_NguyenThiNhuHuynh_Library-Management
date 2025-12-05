<template>
  <div class="register-background">
    <div class="overlay"></div>

    <div class="register-container">
      <LoadingSpinner :show="loading" />

      <div class="register-card">
        <h1>Đăng ký tài khoản độc giả</h1>
        <p>Tạo tài khoản để dễ dàng mượn và trả sách</p>

        <form @submit.prevent="handleSubmit" novalidate class="register-form">
          <div v-if="error" class="alert-error">
            {{ error }}
            <button type="button" class="alert-close" @click="clearError">
              ×
            </button>
          </div>

          <div class="form-group">
            <label>Mã độc giả <span class="required">*</span></label>
            <input
              v-model="formData.maDocGia"
              @input="validateField('maDocGia')"
            />
            <div class="error-message" v-if="errors.maDocGia">
              {{ errors.maDocGia }}
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label>Họ <span class="required">*</span></label>
              <input v-model="formData.hoLot" @input="validateField('hoLot')" />
              <div class="error-message" v-if="errors.hoLot">
                {{ errors.hoLot }}
              </div>
            </div>
            <div class="form-group">
              <label>Tên <span class="required">*</span></label>
              <input v-model="formData.ten" @input="validateField('ten')" />
              <div class="error-message" v-if="errors.ten">
                {{ errors.ten }}
              </div>
            </div>
          </div>

          <div class="form-group">
            <label>Ngày sinh <span class="required">*</span></label>
            <input
              type="date"
              v-model="formData.ngaySinh"
              @input="validateField('ngaySinh')"
            />
            <div class="error-message" v-if="errors.ngaySinh">
              {{ errors.ngaySinh }}
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label>Giới tính <span class="required">*</span></label>
              <select v-model="formData.phai" @change="validateField('phai')">
                <option value="Nam">Nam</option>
                <option value="Nữ">Nữ</option>
              </select>
              <div class="error-message" v-if="errors.phai">
                {{ errors.phai }}
              </div>
            </div>
            <div class="form-group">
              <label>Điện thoại <span class="required">*</span></label>
              <input
                type="tel"
                v-model="formData.dienThoai"
                @input="validateField('dienThoai')"
              />
              <div class="error-message" v-if="errors.dienThoai">
                {{ errors.dienThoai }}
              </div>
            </div>
          </div>

          <div class="form-group">
            <label>Địa chỉ <span class="required">*</span></label>
            <input v-model="formData.diaChi" @input="validateField('diaChi')" />
            <div class="error-message" v-if="errors.diaChi">
              {{ errors.diaChi }}
            </div>
          </div>

          <div class="form-group">
            <label>Email <span class="required">*</span></label>
            <input
              type="email"
              v-model="formData.email"
              @input="validateField('email')"
            />
            <div class="error-message" v-if="errors.email">
              {{ errors.email }}
            </div>
          </div>

          <div class="form-row">
            <div class="form-group password-group">
              <label>Mật khẩu <span class="required">*</span></label>
              <div class="password-input-wrapper">
                <input
                  v-model="formData.password"
                  :type="showPassword ? 'text' : 'password'"
                  @input="validateField('password')"
                />
                <button
                  type="button"
                  class="password-toggle"
                  @click="togglePasswordVisibility"
                >
                  <i
                    :class="showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"
                  ></i>
                </button>
              </div>
              <div class="error-message" v-if="errors.password">
                {{ errors.password }}
              </div>
            </div>

            <div class="form-group password-group">
              <label>Xác nhận mật khẩu <span class="required">*</span></label>
              <div class="password-input-wrapper">
                <input
                  v-model="formData.confirmPassword"
                  :type="showConfirmPassword ? 'text' : 'password'"
                  @input="validateField('confirmPassword')"
                />

                <button
                  type="button"
                  class="password-toggle"
                  @click="toggleConfirmPasswordVisibility"
                >
                  <i
                    :class="
                      showConfirmPassword ? 'fas fa-eye-slash' : 'fas fa-eye'
                    "
                  ></i>
                </button>
              </div>
              <div class="error-message" v-if="errors.confirmPassword">
                {{ errors.confirmPassword }}
              </div>
            </div>
          </div>

          <button type="submit" class="btn-register" :disabled="loading">
            {{ loading ? "Đang xử lý..." : "Đăng ký" }}
          </button>

          <p class="login-link">
            Đã có tài khoản?
            <router-link to="/login" class="text-decoration-none fw-bold"
              >Đăng nhập</router-link
            >
          </p>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed } from "vue";
import { useStore } from "vuex";
import { useRouter } from "vue-router";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import { showError, showSuccess } from "@/utils/notifications";

export default {
  name: "RegisterForm",
  components: { LoadingSpinner },
  setup() {
    const store = useStore();
    const router = useRouter();
    const formData = ref({
      maDocGia: "",
      hoLot: "",
      ten: "",
      ngaySinh: "",
      phai: "Nam",
      diaChi: "",
      dienThoai: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
    const errors = ref({});
    const loading = computed(() => store.state.auth.loading);
    const error = computed(() => store.state.auth.error);
    const showPassword = ref(false);
    const showConfirmPassword = ref(false);

    const validateField = (field) => {
      const newErrors = { ...errors.value };

      if (field === "maDocGia") {
        if (!formData.value.maDocGia) {
          newErrors.maDocGia = "Mã độc giả là bắt buộc";
        } else {
          delete newErrors.maDocGia;
        }
      }

      if (field === "hoLot") {
        if (!formData.value.hoLot) {
          newErrors.hoLot = "Họ là bắt buộc";
        } else {
          delete newErrors.hoLot;
        }
      }

      if (field === "ten") {
        if (!formData.value.ten) {
          newErrors.ten = "Tên là bắt buộc";
        } else {
          delete newErrors.ten;
        }
      }

      if (field === "ngaySinh") {
        if (!formData.value.ngaySinh) {
          newErrors.ngaySinh = "Ngày sinh là bắt buộc";
        } else {
          delete newErrors.ngaySinh;
        }
      }

      if (field === "phai") {
        if (!formData.value.phai) {
          newErrors.phai = "Giới tính là bắt buộc";
        } else {
          delete newErrors.phai;
        }
      }

      if (field === "diaChi") {
        if (!formData.value.diaChi) {
          newErrors.diaChi = "Địa chỉ là bắt buộc";
        } else {
          delete newErrors.diaChi;
        }
      }

      if (field === "dienThoai") {
        if (!formData.value.dienThoai) {
          newErrors.dienThoai = "Số điện thoại là bắt buộc";
        } else if (!/^[0][0-9]{9}$/.test(formData.value.dienThoai)) {
          newErrors.dienThoai =
            "Số điện thoại phải bắt đầu bằng 0 và có đúng 10 chữ số";
        } else {
          delete newErrors.dienThoai;
        }
      }

      if (field === "email") {
        if (!formData.value.email) {
          newErrors.email = "Email là bắt buộc";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.value.email)) {
          newErrors.email = "Email không hợp lệ";
        } else {
          delete newErrors.email;
        }
      }

      if (field === "password") {
        if (!formData.value.password) {
          newErrors.password = "Mật khẩu là bắt buộc";
        } else if (formData.value.password.length < 5) {
          newErrors.password = "Mật khẩu phải có ít nhất 5 ký tự";
        } else if (!/(?=.*[A-Za-z])(?=.*\d).+/.test(formData.value.password)) {
          newErrors.password = "Mật khẩu phải chứa cả chữ và số";
        } else {
          delete newErrors.password;
        }
        // Kiểm tra lại confirmPassword khi password thay đổi
        if (
          formData.value.confirmPassword &&
          formData.value.confirmPassword !== formData.value.password
        ) {
          newErrors.confirmPassword = "Mật khẩu và xác nhận mật khẩu phải khớp";
        } else if (formData.value.confirmPassword) {
          delete newErrors.confirmPassword;
        }
      }

      if (field === "confirmPassword") {
        if (!formData.value.confirmPassword) {
          newErrors.confirmPassword = "Xác nhận mật khẩu là bắt buộc";
        } else if (formData.value.confirmPassword !== formData.value.password) {
          newErrors.confirmPassword = "Mật khẩu và xác nhận mật khẩu phải khớp";
        } else {
          delete newErrors.confirmPassword;
        }
      }

      errors.value = newErrors;
    };

    const validateForm = () => {
      const newErrors = {};
      if (!formData.value.maDocGia) {
        newErrors.maDocGia = "Mã độc giả là bắt buộc";
      }
      if (!formData.value.hoLot) {
        newErrors.hoLot = "Họ là bắt buộc";
      }
      if (!formData.value.ten) {
        newErrors.ten = "Tên là bắt buộc";
      }
      if (!formData.value.ngaySinh) {
        newErrors.ngaySinh = "Ngày sinh là bắt buộc";
      }
      if (!formData.value.phai) {
        newErrors.phai = "Giới tính là bắt buộc";
      }
      if (!formData.value.diaChi) {
        newErrors.diaChi = "Địa chỉ là bắt buộc";
      }
      if (!formData.value.dienThoai) {
        newErrors.dienThoai = "Số điện thoại là bắt buộc";
      } else if (!/^[0][0-9]{9}$/.test(formData.value.dienThoai)) {
        newErrors.dienThoai =
          "Số điện thoại phải bắt đầu bằng 0 và có đúng 10 chữ số";
      }
      if (!formData.value.email) {
        newErrors.email = "Email là bắt buộc";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.value.email)) {
        newErrors.email = "Email không hợp lệ";
      }
      if (!formData.value.password) {
        newErrors.password = "Mật khẩu là bắt buộc";
      } else if (formData.value.password.length < 5) {
        newErrors.password = "Mật khẩu phải có ít nhất 5 ký tự";
      } else if (!/(?=.*[A-Za-z])(?=.*\d).+/.test(formData.value.password)) {
        newErrors.password = "Mật khẩu phải chứa cả chữ và số";
      }
      if (!formData.value.confirmPassword) {
        newErrors.confirmPassword = "Xác nhận mật khẩu là bắt buộc";
      } else if (formData.value.confirmPassword !== formData.value.password) {
        newErrors.confirmPassword = "Mật khẩu và xác nhận mật khẩu phải khớp";
      }
      errors.value = newErrors;
      return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async () => {
      if (!validateForm()) return;

      try {
        await store.dispatch("auth/registerReader", formData.value);
        showSuccess("Đăng ký thành công");
        errors.value = {};
        router.push("/reader");
      } catch (err) {
        // hiển thị message rõ hơn
        const msg = err?.response?.data?.message || err?.message || String(err);
        showError(msg);
      }
    };

    const clearError = () => store.commit("auth/SET_ERROR", null);
    const togglePasswordVisibility = () =>
      (showPassword.value = !showPassword.value);
    const toggleConfirmPasswordVisibility = () => {
      showConfirmPassword.value = !showConfirmPassword.value;
    };
    return {
      formData,
      loading,
      error,
      errors,
      showPassword,
      togglePasswordVisibility,
      showConfirmPassword,
      toggleConfirmPasswordVisibility,
      handleSubmit,
      clearError,
      validateField,
    };
  },
};
</script>

<style scoped>
* {
  box-sizing: border-box;
}
.register-background {
  min-height: 100vh;
  background: url("/src/assets/premium_photo-1661875977781-adbb21036841.avif")
    no-repeat center center;
  background-size: cover;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
}

.overlay {
  position: absolute;
  inset: 0;
  background: rgba(255, 255, 255, 0.35);
  backdrop-filter: blur(3px);
}

.register-container {
  position: relative;
  width: 100%;
  max-width: 520px;
  padding: 20px;
  z-index: 2;
}
.register-card {
  background: rgba(255, 255, 255, 0.25); /* trong suốt */
  padding: 20px 28px;
  border-radius: 12px;
  backdrop-filter: blur(10px); /* hiệu ứng kính */
  -webkit-backdrop-filter: blur(10px); /* safari support */
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.18);
  border: 1px solid rgba(255, 255, 255, 0.4); /* viền kính đẹp */
}

.register-card h1 {
  font-size: 1.5rem;
  text-align: center;
  margin-bottom: 6px;
}
.register-card p {
  text-align: center;
  color: #666;
  margin-bottom: 12px;
}

.form-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 10px;
}
.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
input,
select {
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
}
.password-input-wrapper {
  position: relative;
}
.password-toggle {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  background: transparent;
  border: none;
  cursor: pointer;
}

.btn-register {
  width: 100%;
  background: #1e88e5;
  color: #fff;
  border: none;
  padding: 10px;
  border-radius: 6px;
  cursor: pointer;
  margin-top: 8px;
}
.btn-register:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.error-message {
  color: #f44336;
  font-size: 0.85rem;
  margin-top: 6px;
}
.alert-error {
  background: #ffebee;
  color: #c62828;
  padding: 10px;
  border-radius: 8px;
  margin-bottom: 8px;
  position: relative;
}
.alert-close {
  position: absolute;
  right: 8px;
  top: 6px;
  border: none;
  background: transparent;
  font-size: 1.1rem;
  cursor: pointer;
}
</style>
