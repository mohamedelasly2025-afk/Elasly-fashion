<template>
  <div class="auth-container" :dir="direction">
    <div class="login-box">
      <div class="auth-header">
        <div class="logo-circle">
          <img src="../assets/images/main logo.jpg" alt="Al Asly Logo" class="brand-img" />
        </div>
        <h1 class="brand-name">AL ASLY LUXURY</h1>
        <p class="welcome-text">
          {{ translate("مرحباً بك مجدداً، يرجى تسجيل الدخول", "Welcome back. Please sign in.") }}
        </p>
      </div>

      <form @submit.prevent="handleLogin" class="auth-form">
        <div class="input-field">
          <i class="fas fa-user"></i>
          <input 
            v-model="username" 
            type="text" 
            :placeholder="translate('اسم المستخدم', 'Username')" 
            required 
          />
        </div>

        <div class="input-field">
          <i class="fas fa-lock"></i>
          <input 
            v-model="password" 
            type="password" 
            :placeholder="translate('كلمة المرور', 'Password')" 
            required 
          />
        </div>

        <p v-if="errorMsg" class="error-text">{{ errorMsg }}</p>

        <button type="submit" class="submit-btn">
          <span>{{ translate("دخول", "Sign in") }}</span>
          <i class="fas fa-arrow-left"></i>
        </button>
      </form>

      <div class="auth-footer">
        <p>
          {{ translate("ليس لديك حساب؟", "Don't have an account?") }}
          <router-link to="/signup" class="link">
            {{ translate("إنشاء حساب جديد", "Create an account") }}
          </router-link>
        </p>
        <div class="divider"></div>
        <router-link to="/" class="back-home">
          <i class="fas fa-home"></i>
          {{ translate("العودة للمعرض", "Back to the store") }}
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { direction, translate } from "../i18n";

const pass = ref("");
const router = useRouter();


const doLogin = () => {
  // تعيين الرتبة كـ visitor لتجنب ظهور لوحة تحكم الأدمن
  localStorage.setItem("userRole", "visitor"); 
  
  // الانتقال إلى الصفحة الرئيسية
  router.push("/"); 
};
</script>

<style scoped>
/* التنسيق العام */
.auth-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #1a1a1a 0%, #000 100%);
  padding: 20px;
}

.login-box {
  background: #fff;
  width: 100%;
  max-width: 420px;
  padding: 50px 40px;
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0,0,0,0.4);
  text-align: center;
}

/* الشعار */
.logo-circle {
  width: 90px;
  height: 90px;
  margin: 0 auto 20px;
  border-radius: 50%;
  padding: 5px;
  background: #fff;
  border: 2px solid #ddc26a;
  overflow: hidden;
}

.brand-img { width: 100%; height: 100%; object-fit: cover; }
.brand-name { font-size: 1.6rem; letter-spacing: 2px; color: #111; margin-bottom: 5px; }
.welcome-text { color: #888; font-size: 0.9rem; margin-bottom: 35px; }

/* الحقول */
.input-field {
  display: flex;
  align-items: center;
  background: #f5f5f5;
  margin-bottom: 15px;
  padding: 12px 20px;
  border-radius: 10px;
  border: 1px solid transparent;
  transition: 0.3s;
}

.input-field:focus-within { border-color: #ddc26a; background: #fff; }
.input-field i { color: #aaa; margin-left: 15px; }
.input-field input { 
  border: none; background: none; outline: none; width: 100%; 
  font-size: 0.95rem; color: #333;
}

/* الزر */
.submit-btn {
  width: 100%;
  padding: 15px;
  background: #111;
  color: #ddc26a;
  border: none;
  border-radius: 10px;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  margin-top: 20px;
  transition: 0.3s;
}

.submit-btn:hover { background: #ddc26a; color: #111; transform: translateY(-3px); }

/* الروابط */
.error-text { color: #8b2323; font-size: 0.85rem; margin-top: 10px; }
.auth-footer { margin-top: 30px; font-size: 0.9rem; color: #666; }
.link { color: #8b2323; text-decoration: none; font-weight: bold; }
.divider { width: 40px; height: 1px; background: #eee; margin: 20px auto; }
.back-home { color: #999; text-decoration: none; display: flex; align-items: center; justify-content: center; gap: 8px; }
</style>