<template>
  <div class="main-wrapper" dir="ltr">
    <!-- HEADER -->
    <header class="hero-header">
      <div class="logo-wrapper">
        <img src="../assets/images/main logo.jpg" class="main-logo-img" />
        <img src="../assets/images/aslyfashion.png" class="tagline-img" />
      </div>
      <div class="gold-divider"></div>
    </header>

    <!-- ADMIN PANEL -->
    <section v-if="userRole === 'admin'" class="admin-master-panel">
      <div class="panel-card">
        <h3>{{ isEditing ? "✨ Edit Design" : "➕ New Design" }}</h3>

        <div class="admin-inputs">
          <input v-model="form.name" placeholder="Name" />
          <input v-model="form.description" placeholder="Description" />
          <input v-model="form.price" type="number" placeholder="Price" />
          <input v-model="form.image" placeholder="Image name" />
        </div>

        <button @click="isEditing ? updateItem() : addItem()" class="btn-save">
          {{ isEditing ? "Update" : "Add" }}
        </button>

        <button v-if="isEditing" @click="resetForm">Cancel</button>
        <button @click="logout" class="logout-admin-btn">Logout</button>
      </div>
    </section>

    <!-- PRODUCTS -->
    <main class="collection-grid">
      <div
        v-for="(item, index) in collection"
        :key="item.id"
        class="product-card"
      >
        <div class="img-container">
          <img :src="getImageUrl(item.image)" />

          <div class="card-overlay">
            <!-- ADMIN -->
            <div v-if="userRole === 'admin'">
              <button @click="editItem(item)">Edit</button>
              <button @click="deleteItem(index)">Delete</button>
            </div>

            <!-- VISITOR -->
            <div v-else>
              <button class="view">Explore</button>
              <button class="add" @click="addToCart(item)">Add to Cart</button>
            </div>
          </div>
        </div>

        <div class="product-meta">
          <h3>{{ item.name }}</h3>
          <p>{{ item.description }}</p>
          <p class="price">{{ item.price }} EGP</p>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const userRole = ref("visitor");
const isEditing = ref(false);

// المنتجات
const collection = ref([
  {
    id: 1,
    name: "Royal Black Abaya",
    description: "Luxury design",
    price: 1200,
    image: "725.jpg",
  },
]);

// الفورم
const form = ref({
  id: null,
  name: "",
  description: "",
  price: "",
  image: "",
});

// تحميل الدور
onMounted(() => {
  userRole.value = localStorage.getItem("userRole") || "visitor";
});

// تسجيل خروج
const logout = () => {
  localStorage.clear();
  router.push("/login");
};

// إضافة منتج
const addItem = () => {
  if (!form.value.name) return;

  collection.value.push({
    ...form.value,
    id: Date.now(),
  });

  resetForm();
};

// تعديل
const editItem = (item) => {
  isEditing.value = true;
  form.value = { ...item };
};

// تحديث
const updateItem = () => {
  const index = collection.value.findIndex((i) => i.id === form.value.id);
  if (index !== -1) {
    collection.value[index] = { ...form.value };
  }
  resetForm();
};

// حذف
const deleteItem = (index) => {
  if (confirm("Delete item?")) {
    collection.value.splice(index, 1);
  }
};

// reset
const resetForm = () => {
  form.value = { id: null, name: "", description: "", price: "", image: "" };
  isEditing.value = false;
};

// صورة
const getImageUrl = (name) => {
  try {
    return new URL(`../assets/images/${name}`, import.meta.url).href;
  } catch {
    return "https://via.placeholder.com/400";
  }
};

// ⭐⭐⭐ أهم جزء: الكارت
const addToCart = (item) => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existing = cart.find((i) => i.id === item.id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: 1,
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Added to cart 🛒");
};
</script>

<style scoped>
.main-wrapper {
  font-family: sans-serif;
}

.collection-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  padding: 40px;
}

.product-card {
  border: 1px solid #eee;
}

.img-container {
  height: 400px;
  position: relative;
}

.img-container img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  opacity: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
}

.product-card:hover .card-overlay {
  opacity: 1;
}

button {
  padding: 10px 15px;
  border: none;
  cursor: pointer;
}

.add {
  background: black;
  color: white;
}

.view {
  background: white;
}

.price {
  color: #8b2323;
  font-weight: bold;
}
</style>
