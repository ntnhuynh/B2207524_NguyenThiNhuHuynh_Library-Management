<template>
  <div class="login-background">
    <div class="overlay"></div>

    <div class="login-container">
      <div class="login-box">
        <!-- Form đăng nhập -->
        <div class="login-right">
          <LoadingSpinner :show="loading" />

          <div class="login-title">
            <h1>Đăng nhập</h1>
            <p>Truy cập tài khoản của bạn</p>
          </div>

          
          <div class="user-type-tabs">
            <button
              class="tab-button"
              :class="{ active: userType === 'reader' }"
              @click="userType = 'reader'"
            >
              Độc giả
            </button>
            <button
              class="tab-button"
              :class="{ active: userType === 'staff' }"
              @click="userType = 'staff'"
            >
              Nhân viên
            </button>
          </div>

          <form @submit.prevent="handleSubmit" novalidate class="login-form">
            <!-- Thông báo lỗi -->
            <div v-if="error" class="alert alert-error">
              {{ error }}
              <button type="button" class="alert-close" @click="clearError">
                ×
              </button>
            </div>

            <!-- MSNV -->
            <div class="form-group" v-if="userType === 'staff'">
              <label>MSNV <span class="required">*</span></label>
              <input
                v-model="credentials.MSNV"
                type="text"
                class="form-control"
                :class="{ 'is-invalid': errors.MSNV }"
                placeholder="Nhập MSNV"
                required
                @input="validateField('MSNV')"
              />
              <div class="error-message" v-if="errors.MSNV">
                {{ errors.MSNV }}
              </div>
            </div>

            <!-- Email -->
            <div class="form-group" v-if="userType === 'reader'">
              <label>Email <span class="required">*</span></label>
              <input
                v-model="credentials.email"
                type="email"
                class="form-control"
                :class="{ 'is-invalid': errors.email }"
                placeholder="Nhập email"
                required
                @input="validateField('email')"
              />
              <div class="error-message" v-if="errors.email">
                {{ errors.email }}
              </div>
            </div>

            <!-- Password -->
            <div class="form-group password-group">
              <label>Mật khẩu <span class="required">*</span></label>
              <div class="password-input-wrapper">
                <input
                  v-model="credentials.password"
                  :type="showPassword ? 'text' : 'password'"
                  class="form-control"
                  :class="{ 'is-invalid': errors.password }"
                  placeholder="Nhập mật khẩu"
                  required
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

            <button type="submit" class="btn-login" :disabled="loading">
              {{ loading ? "Đang xử lý..." : "Đăng nhập" }}
            </button>

            <p class="register-link">
              Chưa có tài khoản?
              <router-link to="/register" class="fw-bold"
                >Đăng ký ngay</router-link
              >
            </p>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed } from "vue";
import { useStore } from "vuex";
import { useRouter } from "vue-router";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import { showError } from "@/utils/notifications";

export default {
  name: "LoginForm",
  components: { LoadingSpinner },
  setup() {
    const store = useStore();
    const router = useRouter();
    const userType = ref("reader");
    const credentials = ref({
      MSNV: "",
      email: "",
      password: "",
    });
    const errors = ref({});
    const loginAttempts = ref(0);
    const showPassword = ref(false);

    const loading = computed(() => store.state.auth.loading);
    const error = computed(() => store.state.auth.error);

    const validateField = (field) => {
      const newErrors = { ...errors.value };

      if (field === "MSNV" && userType.value === "staff") {
        if (!credentials.value.MSNV) {
          newErrors.MSNV = "MSNV là bắt buộc";
        } else {
          delete newErrors.MSNV;
        }
      }

      if (field === "email" && userType.value === "reader") {
        if (!credentials.value.email) {
          newErrors.email = "Email là bắt buộc";
        } else if (
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(credentials.value.email)
        ) {
          newErrors.email = "Email không hợp lệ";
        } else {
          delete newErrors.email;
        }
      }

      if (field === "password") {
        if (!credentials.value.password) {
          newErrors.password = "Mật khẩu là bắt buộc";
        } else if (credentials.value.password.length < 5) {
          newErrors.password = "Mật khẩu phải có ít nhất 5 ký tự";
        } else if (
          !/(?=.*[A-Za-z])(?=.*\d).+/.test(credentials.value.password)
        ) {
          newErrors.password = "Mật khẩu phải chứa cả chữ và số";
        } else {
          delete newErrors.password;
        }
      }

      errors.value = newErrors;
    };

    const validateForm = () => {
      const newErrors = {};
      if (userType.value === "staff" && !credentials.value.MSNV) {
        newErrors.MSNV = "MSNV là bắt buộc";
      }
      if (userType.value === "reader" && !credentials.value.email) {
        newErrors.email = "Email là bắt buộc";
      } else if (
        userType.value === "reader" &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(credentials.value.email)
      ) {
        newErrors.email = "Email không hợp lệ";
      }
      if (!credentials.value.password) {
        newErrors.password = "Mật khẩu là bắt buộc";
      } else if (credentials.value.password.length < 5) {
        newErrors.password = "Mật khẩu phải có ít nhất 5 ký tự";
      } else if (!/(?=.*[A-Za-z])(?=.*\d).+/.test(credentials.value.password)) {
        newErrors.password = "Mật khẩu phải chứa cả chữ và số";
      }
      errors.value = newErrors;
      return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async () => {
      if (!validateForm()) {
        return;
      }

      try {
        loginAttempts.value += 1;
        if (userType.value === "staff") {
          await store.dispatch("auth/loginStaff", {
            MSNV: credentials.value.MSNV,
            password: credentials.value.password,
          });
          router.push("/admin");
        } else {
          await store.dispatch("auth/loginReader", {
            email: credentials.value.email,
            password: credentials.value.password,
          });
          router.push("/reader");
        }
        loginAttempts.value = 0;
        errors.value = {};
      } catch (err) {
        showError(err);
      }
    };

    const clearError = () => {
      store.commit("auth/SET_ERROR", null);
    };

    const togglePasswordVisibility = () => {
      showPassword.value = !showPassword.value;
    };

    return {
      userType,
      credentials,
      loading,
      error,
      errors,
      loginAttempts,
      showPassword,
      togglePasswordVisibility,
      handleSubmit,
      clearError,
      validateField,
    };
  },
};
</script>
<style scoped>

.login-background {
  min-height: 100vh;
  background-image: url("../../assets/premium_photo-1661875977781-adbb21036841.avif");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  padding: 20px;
  font-family: "Segoe UI", sans-serif;
}


.overlay {
  position: absolute;
  width: 100%;
  height: 100%;
  background: rgba(6, 37, 62, 0.45);
  backdrop-filter: blur(3px);
  top: 0;
  left: 0;
}


.login-container {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 450px;
}


.login-box {
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(8px);
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.25);
  animation: fadeInUp 0.5s ease;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.login-right {
  display: flex;
  flex-direction: column;
}

.login-title {
  text-align: center;
  margin-bottom: 15px;
}

.login-title h1 {
  font-size: 1.7rem;
  font-weight: 700;
  color: #0d47a1;
}

.login-title p {
  font-size: 0.9rem;
  color: #35506a;
}


.user-type-tabs {
  display: flex;
  background: #eaf3ff;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid #cfdff3;
  margin-bottom: 20px;
}

.tab-button {
  flex: 1;
  padding: 10px;
  border: none;
  background: transparent;
  color: #4b657b;
  font-weight: 500;
  cursor: pointer;
}

.tab-button.active {
  background: #2196f3;
  color: white;
}

/* Form fields */
.form-group {
  display: flex;
  flex-direction: column;
}

label {
  font-size: 0.85rem;
  color: #35506a;
  margin-bottom: 4px;
}

.required {
  color: #d32f2f;
}

.form-control {
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #c6d6e4;
  background: white;
  transition: 0.2s;
}

.form-control:focus {
  border-color: #2196f3;
  box-shadow: 0 0 0 2px rgba(33, 150, 243, 0.2);
}

.is-invalid {
  border-color: #e53935;
  background: #ffebee;
}

/** Password eye icon */
.password-input-wrapper {
  position: relative;
}
.password-toggle {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  background: transparent;
  border: none;
  cursor: pointer;
  color: #607d8b;
}

/* Error text */
.error-message {
  font-size: 0.8rem;
  color: #e53935;
}

/* Alert */
.alert-error {
  background: #ffebee;
  color: #c62828;
  padding: 12px;
  border-radius: 10px;
  position: relative;
  border-left: 4px solid #ef5350;
}

.alert-close {
  position: absolute;
  right: 10px;
  top: 5px;
  background: none;
  border: none;
  color: inherit;
  cursor: pointer;
}

/* Button */
.btn-login {
  background: #2196f3;
  color: white;
  padding: 12px;
  border-radius: 8px;
  width: 100%;
  border: none;
  margin-top: 10px;
  font-weight: 600;
  transition: 0.2s;
}

.btn-login:hover:not(:disabled) {
  background: #0d8be3;
  transform: translateY(-1px);
}

.btn-login:disabled {
  opacity: 0.6;
}

.register-link {
  text-align: center;
  margin-top: 14px;
  font-size: 0.9rem;
  color: #32536c;
}

.register-link a {
  color: #2196f3;
  font-weight: 600;
}
</style>
