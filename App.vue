<template>
  <div class="app-shell" :dir="direction">
    <nav
      v-if="$route.name === 'Login' || $route.name === 'Signup'"
      class="navbar"
    >
      <div class="nav-container">
        <span class="nav-brand">AL ASLY LUXURY</span>
        <div class="nav-center-links">
          <router-link to="/" class="nav-item" active-class="active-link">
            {{ translate("الرئيسية", "Home") }}
          </router-link>
          <span class="nav-sep">|</span>
          <router-link to="/cart" class="nav-item" active-class="active-link">
            {{ translate("السلة", "Cart") }}
          </router-link>
          <span class="nav-sep">|</span>
          <router-link to="/login" class="nav-item" active-class="active-link">
            {{ translate("دخول", "Login") }}
          </router-link>
        </div>
      </div>
    </nav>

    <router-view />
    <button class="language-toggle" @click="toggleLanguage">
      {{ language === "ar" ? "English" : "العربية" }}
    </button>
  </div>
</template>

<script setup>
import { direction, language, toggleLanguage, translate } from "./i18n";
</script>

<style>
/* تنسيقات الناف بار الأساسية */
.navbar { padding: 20px 5%; border-bottom: 1px solid #f0f0f0; background: #fff; position: sticky; top: 0; z-index: 1000; }
.nav-container { display: flex; justify-content: space-between; align-items: center; }
.nav-brand { letter-spacing: 4px; font-weight: bold; font-family: serif; }
.nav-center-links { display: flex; gap: 15px; align-items: center; }
.nav-item { text-decoration: none; color: #333; font-size: 0.9rem; font-weight: 600; }
.active-link { color: #2ecc71 !important; border-bottom: 2px solid #000; }
.nav-sep { color: #ddd; }
.language-toggle {
  position: fixed;
  inset-inline-start: 18px;
  bottom: 18px;
  z-index: 1100;
  padding: 10px 16px;
  color: #201c14;
  background: #e5c56e;
  border: 1px solid #c9a84c;
  border-radius: 24px;
  box-shadow: 0 4px 14px rgb(0 0 0 / 18%);
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.2;
  cursor: pointer;
}
</style>