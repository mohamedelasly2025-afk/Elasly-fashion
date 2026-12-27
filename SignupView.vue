<template>
  <div class="auth-wrapper" :dir="direction">
    <div class="auth-card">
      <h1 class="brand-logo">Al Asly</h1>
      <h2>{{ translate("إنشاء حساب جديد", "Create an account") }}</h2>
      
      <div class="form-fields">
        <input v-model="username" type="text" :placeholder="translate('اسم المستخدم', 'Username')" required />
        <input v-model="email" type="email" :placeholder="translate('البريد الإلكتروني', 'Email address')" required />
        <input v-model="password" type="password" :placeholder="translate('كلمة المرور', 'Password')" required />
        
        <button @click="handleSignup" class="submit-btn">
          {{ translate("إنشاء الحساب ودخول المعرض", "Create account and enter the store") }}
        </button>
      </div>

      <div class="auth-footer">
        <p>
          {{ translate("لديك حساب بالفعل؟", "Already have an account?") }}
          <router-link to="/login">
            {{ translate("تسجيل الدخول", "Sign in") }}
          </router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { direction, translate } from "../i18n";

const router = useRouter();
const username = ref("");
const email = ref("");
const password = ref("");

const handleSignup = () => {
  if (username.value && email.value && password.value) {
    
    // 1. تحديد الرتبة كـ "visitor" لضمان عدم ظهور لوحة التحكم الغريبة
    localStorage.setItem("userRole", "visitor"); 
    
    // 2. حفظ اسم المستخدم للترحيب به
    localStorage.setItem("userName", username.value);

    // 3. الانتقال فوراً لصفحة الـ HomeView
    alert(
      translate(
        `مرحباً بك يا ${username.value}! تم إنشاء حسابك بنجاح.`,
        `Welcome, ${username.value}! Your account has been created.`,
      ),
    );
    router.push("/"); 
    
  } else {
    alert(translate("يرجى ملء جميع البيانات أولاً!", "Please fill in all fields first."));
  }
};
</script>

<style scoped>
.auth-wrapper { height: 100vh; display: flex; justify-content: center; align-items: center; background: #1a1a1a; }
.auth-card { background: white; padding: 50px; border-radius: 12px; width: 400px; text-align: center; border-top: 5px solid #8b2323; box-shadow: 0 10px 25px rgba(0,0,0,0.2); }
.brand-logo { color: #8b2323; font-size: 2.2rem; margin-bottom: 15px; letter-spacing: 2px; }
.form-fields input { width: 100%; padding: 12px; margin-bottom: 15px; border: 1px solid #ddd; border-radius: 6px; outline: none; }
.submit-btn { width: 100%; padding: 14px; background: #1a1a1a; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: bold; transition: 0.3s; }
.submit-btn:hover { background: #8b2323; }
.auth-footer { margin-top: 20px; font-size: 0.9rem; }
.auth-footer a { color: #8b2323; text-decoration: none; font-weight: bold; }
</style>