<template>
  <div v-if="!isAuthorized" class="admin-login" :dir="direction">
    <form class="admin-login-card" @submit.prevent="login">
      <h1>{{ translate("دخول لوحة الإدارة", "Admin sign in") }}</h1>
      <label for="admin-username">
        {{ translate("اسم المستخدم", "Username") }}
      </label>
      <input id="admin-username" v-model="username" type="text" autocomplete="username" required />
      <label for="admin-password">
        {{ translate("كلمة المرور", "Password") }}
      </label>
      <input id="admin-password" v-model="password" type="password" autocomplete="current-password" required />
      <p v-if="loginError" class="login-error">{{ loginError }}</p>
      <button type="submit">{{ translate("دخول", "Sign in") }}</button>
    </form>
  </div>

  <div v-else class="main-wrapper" :dir="direction">
    <nav class="admin-navbar">
      <div class="nav-container">
        <router-link to="/" class="nav-brand">AL ASLY LUXURY</router-link>
        <div class="nav-links">
          <button @click="logout" class="logout-btn">
            {{ translate("تسجيل خروج", "Log out") }}
          </button>
        </div>
      </div>
    </nav>

    <main class="admin-main">
      <header class="admin-header">
        <h1>
          {{ translate("لوحة تحكم إدارة العبايات 🔥", "Abaya Administration 🔥") }}
        </h1>
        <div class="gold-divider"></div>
      </header>

      <!-- كارت إضافة / تعديل المنتج -->
      <section class="admin-form-card">
        <div class="card-header">
          <h3>
            {{
              isEditing
                ? translate("✨ تعديل بيانات التصميم", "✨ Edit design")
                : translate("➕ إضافة تصميم جديد", "➕ Add a new design")
            }}
          </h3>
        </div>

        <div class="form-grid">
          <div class="input-group">
            <label>{{ translate("اسم الموديل", "Product name") }}</label>
            <input
              v-model="form.name"
              type="text"
              :placeholder="translate('مثلاً: ملكي أسود', 'e.g. Royal black')"
            />
          </div>

          <div class="input-group">
            <label>{{ translate("السعر (EGP)", "Price (EGP)") }}</label>
            <input v-model="form.price" type="number" placeholder="1250" />
          </div>

          <div class="input-group full-width">
            <label>{{ translate("وصف الموديل", "Product description") }}</label>
            <input
              v-model="form.description"
              type="text"
              :placeholder="translate('نوع القماش والتطريز...', 'Fabric and embroidery details...')"
            />
          </div>

          <!-- اختيار نوع العرض -->
          <div class="input-group full-width display-type-box">
            <label>{{ translate("طريقة عرض الصور:", "Image display:") }}</label>
            <div class="radio-options">
              <label class="radio-label">
                <input type="radio" v-model="form.displayType" value="single" />
                {{ translate("صورة واحدة", "Single image") }}
              </label>
              <label class="radio-label">
                <input type="radio" v-model="form.displayType" value="slider" />
                {{ translate("سلايدر", "Slideshow") }}
              </label>
            </div>
          </div>

          <!-- صورة واحدة -->
          <div
            v-if="form.displayType === 'single'"
            class="input-group full-width"
          >
            <label>{{ translate("اختر الصورة", "Choose an image") }}</label>
            <input
              type="file"
              @change="handleSingleImageUpload"
              accept="image/*"
            />
            <div v-if="form.image" class="preview-box">
              <img :src="form.image" />
            </div>
          </div>

          <!-- صور متعددة -->
          <div v-else class="input-group full-width">
            <label>{{ translate("اختر صور متعددة", "Choose multiple images") }}</label>
            <input type="file" multiple @change="handleMultipleImagesUpload" />
            <div class="preview-grid">
              <div
                v-for="(img, i) in form.images"
                :key="i"
                class="preview-item"
              >
                <img :src="img" />
                <button @click="removeImage(i)">×</button>
              </div>
            </div>
          </div>
        </div>

        <button @click="isEditing ? updateItem() : addItem()" class="btn-main">
          {{
            isEditing
              ? translate("حفظ التعديل", "Save changes")
              : translate("إضافة", "Add")
          }}
        </button>
      </section>

      <!-- المنتجات -->
      <section class="admin-list">
        <h2>
          {{ translate("المجموعة الحالية", "Current collection") }} ({{ collection.length }})
        </h2>
        <div class="admin-grid">
          <div
            v-for="(item, index) in collection"
            :key="item.id"
            class="mini-card"
          >
            <img
              :src="item.displayType === 'slider' ? item.images[0] : item.image"
            />
            <div class="mini-info">
              <h4>{{ item.name }}</h4>
              <p>{{ item.price }} EGP</p>
              <button @click="editItem(item)">
                {{ translate("تعديل", "Edit") }}
              </button>
              <button @click="deleteItem(index)">
                {{ translate("حذف", "Delete") }}
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import { useRouter } from "vue-router";
import { direction, translate } from "../i18n";

const router = useRouter();
const isEditing = ref(false);
const isAuthorized = ref(localStorage.getItem("adminAccess") === "true");
const username = ref("");
const password = ref("");
const loginError = ref("");

const collection = ref(
  JSON.parse(localStorage.getItem("alAslyCollection")) || [],
);

const form = ref({
  id: null,
  name: "",
  description: "",
  price: "",
  displayType: "single",
  image: "",
  images: [],
});

const login = () => {
  if (username.value === "mohamed" && password.value === "332633") {
    localStorage.setItem("adminAccess", "true");
    isAuthorized.value = true;
    loginError.value = "";
    return;
  }

  loginError.value = translate(
    "اسم المستخدم أو كلمة المرور غير صحيحة",
    "Incorrect username or password",
  );
};

// حفظ البيانات
watch(
  collection,
  (val) => {
    localStorage.setItem("alAslyCollection", JSON.stringify(val));
  },
  { deep: true },
);

// رفع صورة
const handleSingleImageUpload = (e) => {
  const file = e.target.files[0];
  const reader = new FileReader();
  reader.onload = (x) => (form.value.image = x.target.result);
  reader.readAsDataURL(file);
};

// رفع متعدد
const handleMultipleImagesUpload = (e) => {
  Array.from(e.target.files).forEach((file) => {
    const reader = new FileReader();
    reader.onload = (x) => form.value.images.push(x.target.result);
    reader.readAsDataURL(file);
  });
};

const removeImage = (i) => form.value.images.splice(i, 1);

// إضافة
const addItem = () => {
  if (!form.value.name) {
    return alert(translate("اكتب الاسم", "Enter a product name"));
  }
  collection.value.push({ ...form.value, id: Date.now() });
  resetForm();
};

// تعديل
const editItem = (item) => {
  isEditing.value = true;
  form.value = JSON.parse(JSON.stringify(item));
};

// تحديث
const updateItem = () => {
  const i = collection.value.findIndex((x) => x.id === form.value.id);
  collection.value[i] = form.value;
  resetForm();
};

// حذف
const deleteItem = (i) => {
  if (confirm(translate("متأكد؟", "Are you sure?"))) {
    collection.value.splice(i, 1);
  }
};

// reset
const resetForm = () => {
  form.value = {
    id: null,
    name: "",
    description: "",
    price: "",
    displayType: "single",
    image: "",
    images: [],
  };
  isEditing.value = false;
};

// تسجيل خروج
const logout = () => {
  localStorage.removeItem("adminAccess");
  isAuthorized.value = false;
  router.push("/");
};
</script>

<style scoped>
.admin-login {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 20px;
  background: #1a1a1a;
}
.admin-login-card {
  display: grid;
  gap: 12px;
  width: min(100%, 400px);
  padding: 32px;
  border-radius: 12px;
  background: #fff;
}
.admin-login-card input {
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
}
.admin-login-card button {
  padding: 12px;
  border: 0;
  border-radius: 6px;
  background: #111;
  color: #ddc26a;
  cursor: pointer;
}
.login-error { color: #8b2323; }
.main-wrapper {
  min-height: 100vh;
  padding-bottom: 56px;
  color: #26221d;
  background: #f7f5f1;
  font-family: "Cairo", sans-serif;
}
.admin-navbar {
  display: block;
  padding: 14px 5%;
  background: #171614;
  border-bottom: 2px solid #c9a84c;
}
.nav-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 1200px;
  margin: 0 auto;
}
.nav-brand {
  color: #e5c56e;
  font-family: "Playfair Display", serif;
  font-size: 1.1rem;
  font-weight: 700;
  letter-spacing: 2px;
  text-decoration: none;
}
.logout-btn {
  padding: 9px 18px;
  color: #1b1915;
  background: #e5c56e;
  border: 0;
  border-radius: 6px;
  font: inherit;
  cursor: pointer;
}
.admin-main {
  width: min(100% - 32px, 1100px);
  margin: 0 auto;
}
.admin-header {
  padding: 36px 0 24px;
  text-align: center;
}
.admin-header h1 {
  margin: 0;
  color: #27231d;
  font-size: clamp(1.5rem, 4vw, 2.1rem);
  font-weight: 700;
}
.gold-divider {
  width: 76px;
  height: 3px;
  margin: 14px auto 0;
  background: #c9a84c;
}
.admin-form-card {
  padding: clamp(20px, 4vw, 34px);
  background: #fff;
  border: 1px solid #eee8dc;
  border-radius: 14px;
  box-shadow: 0 10px 30px rgb(42 34 20 / 7%);
}
.card-header h3 {
  margin: 0 0 22px;
  font-size: 1.25rem;
  font-weight: 700;
}
.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}
.input-group {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 8px;
}
.input-group.full-width {
  grid-column: 1 / -1;
}
.input-group > label {
  font-weight: 700;
}
.input-group input:not([type="radio"]):not([type="file"]) {
  width: 100%;
  min-height: 44px;
  padding: 10px 12px;
  border: 1px solid #ded8cc;
  border-radius: 7px;
  background: #fff;
  font: inherit;
}
.input-group input:focus {
  border-color: #c9a84c;
  outline: 2px solid rgb(201 168 76 / 18%);
}
.radio-options {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 24px;
}
.radio-label {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}
.preview-box {
  margin-top: 8px;
}
.preview-box img {
  width: min(100%, 240px);
  max-height: 280px;
  border-radius: 8px;
  object-fit: cover;
}
.preview-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.preview-item {
  position: relative;
}
.preview-item img {
  width: 80px;
  height: 100px;
  border-radius: 6px;
  object-fit: cover;
}
.preview-item button {
  position: absolute;
  top: 4px;
  inset-inline-end: 4px;
  width: 24px;
  height: 24px;
  color: #fff;
  background: #8b2323;
  border: 0;
  border-radius: 50%;
  cursor: pointer;
}
.admin-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 230px), 1fr));
  gap: 18px;
  margin-top: 18px;
}
.admin-list {
  margin-top: 38px;
}
.admin-list h2 {
  margin: 0;
  font-size: 1.4rem;
  font-weight: 700;
}
.mini-card {
  overflow: hidden;
  background: #fff;
  border: 1px solid #eee8dc;
  border-radius: 12px;
  box-shadow: 0 6px 18px rgb(42 34 20 / 6%);
}
.mini-card img {
  width: 100%;
  height: 240px;
  object-fit: cover;
}
.mini-info {
  padding: 14px;
}
.mini-info h4,
.mini-info p {
  margin: 0 0 8px;
}
.mini-info h4 {
  font-size: 1.1rem;
  font-weight: 700;
}
.mini-info button {
  margin: 8px 0 0 8px;
  padding: 7px 14px;
  color: #fff;
  background: #28251f;
  border: 0;
  border-radius: 6px;
  font: inherit;
  cursor: pointer;
}
.mini-info button:last-child {
  background: #8b2323;
}
.btn-main {
  margin-top: 22px;
  padding: 11px 28px;
  color: #201c14;
  background: #e5c56e;
  border: 0;
  border-radius: 7px;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}
@media (max-width: 640px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
  .input-group.full-width {
    grid-column: auto;
  }
  .admin-header {
    padding-top: 26px;
  }
  .mini-card img {
    height: 210px;
  }
}
</style>
