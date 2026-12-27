<template>
  <div class="storefront" :dir="direction">
    <div class="service-strip">
      <div class="service-strip-inner">
        <span>{{ translate("توصيل لجميع المحافظات", "Delivery across Egypt") }}</span>
        <span>{{ translate("أناقة تليق بكِ", "Elegance made for you") }}</span>
      </div>
    </div>

    <header class="site-header">
      <div class="header-inner">
        <router-link to="/" class="brand-link" :aria-label="translate('الأصلي للأزياء', 'Al Asly Fashion')">
          <img src="../assets/images/aslyfashion.png" alt="Al Asly Fashion" />
        </router-link>

        <form class="search-form" @submit.prevent>
          <input
            v-model="searchQuery"
            type="search"
            :placeholder="translate('ابحثي عن تصميمك المفضل', 'Search designs')"
          />
          <button type="submit" :aria-label="translate('بحث', 'Search')">
            <i class="fas fa-search"></i>
          </button>
        </form>

        <div class="header-actions">
          <router-link to="/cart" class="header-action cart-action" :aria-label="translate('سلة التسوق', 'Shopping cart')">
            <i class="fas fa-shopping-bag"></i>
            <span>{{ translate("السلة", "Cart") }}</span>
            <span v-if="cartCount > 0" class="cart-count">{{ cartCount }}</span>
          </router-link>
          <router-link to="/login" class="header-action account-action">
            <i class="far fa-user"></i>
            <span>{{ translate("حسابي", "My account") }}</span>
          </router-link>
          <button v-if="userRole === 'admin'" @click="logout" class="logout-btn">
            {{ translate("خروج الأدمن", "Admin logout") }}
          </button>
        </div>
      </div>
    </header>

    <nav class="category-nav" :aria-label="translate('القائمة الرئيسية', 'Main navigation')">
      <div class="category-nav-inner">
        <a class="category-menu-link" href="#collections">
          <i class="fas fa-layer-group"></i>
          {{ translate("تسوقي حسب المجموعة", "Shop collections") }}
        </a>
        <div class="nav-category-links">
          <a href="#top">{{ translate("الرئيسية", "Home") }}</a>
          <a href="#new-arrivals">{{ translate("أحدث التصاميم", "New arrivals") }}</a>
          <a href="#collections">{{ translate("العبايات", "Abayas") }}</a>
          <a href="#contact">{{ translate("تواصل معنا", "Contact us") }}</a>
        </div>
      </div>
    </nav>

    <main id="top">
      <section class="hero-banner">
        <div class="hero-copy">
          <span class="hero-kicker">{{ translate("تشكيلة الأصلي الجديدة", "The new Al Asly collection") }}</span>
          <h1>{{ translate("أناقتك تبدأ من هنا", "Find your signature style") }}</h1>
          <p>
            {{ translate("عبايات بتفاصيل أنيقة وجودة تكمّل إطلالتك في كل مناسبة.", "Thoughtfully crafted abayas, designed to make every occasion feel special.") }}
          </p>
          <a href="#new-arrivals" class="hero-button">
            {{ translate("اكتشفي أحدث التصاميم", "Explore new arrivals") }}
            <i class="fas fa-arrow-left"></i>
          </a>
          <div class="hero-pagination" aria-hidden="true">
            <span class="active"></span><span></span><span></span>
          </div>
        </div>
        <div class="hero-image">
          <img src="../assets/images/abay1.jpg" alt="Al Asly abaya collection" />
          <div class="hero-image-label">
            <span>{{ translate("الأصلي للأزياء", "Al Asly Fashion") }}</span>
            <strong>{{ translate("تفاصيل تصنع الفرق", "Made for the details") }}</strong>
          </div>
        </div>
        <div class="hero-decoration" aria-hidden="true">ASLY</div>
      </section>

      <section id="collections" class="collections-section content-width">
        <div class="section-heading">
          <span class="section-eyebrow">{{ translate("اختاري إطلالتك", "Find your look") }}</span>
          <h2>{{ translate("تصفحي حسب المجموعة", "Shop by collection") }}</h2>
          <p>{{ translate("تصاميم مختارة لتناسب ذوقك ومناسباتك.", "Curated styles for every mood and occasion.") }}</p>
        </div>
        <div class="category-cards">
          <a href="#new-arrivals" class="category-card">
            <img src="../assets/images/abay2.jpg" alt="Black abaya" />
            <span class="category-card-shade"></span>
            <span class="category-card-copy">
              <strong>{{ translate("العبايات السوداء", "Black abayas") }}</strong>
              <small>{{ translate("اكتشفي المجموعة", "Explore the collection") }} <i class="fas fa-arrow-left"></i></small>
            </span>
          </a>
          <a href="#new-arrivals" class="category-card">
            <img src="../assets/images/abay3.jpg" alt="Embroidered abaya" />
            <span class="category-card-shade"></span>
            <span class="category-card-copy">
              <strong>{{ translate("لمسات مطرزة", "Embroidered details") }}</strong>
              <small>{{ translate("اكتشفي المجموعة", "Explore the collection") }} <i class="fas fa-arrow-left"></i></small>
            </span>
          </a>
          <a href="#new-arrivals" class="category-card">
            <img src="../assets/images/abay1.jpg" alt="New abaya collection" />
            <span class="category-card-shade"></span>
            <span class="category-card-copy">
              <strong>{{ translate("وصل حديثاً", "Just arrived") }}</strong>
              <small>{{ translate("اكتشفي المجموعة", "Explore the collection") }} <i class="fas fa-arrow-left"></i></small>
            </span>
          </a>
        </div>
      </section>

      <section class="benefits-strip">
        <div class="content-width benefits-inner">
          <div><i class="fas fa-gem"></i><span>{{ translate("خامات مختارة بعناية", "Carefully selected fabrics") }}</span></div>
          <div><i class="fas fa-box-open"></i><span>{{ translate("تغليف أنيق لكل طلب", "Beautifully packed orders") }}</span></div>
          <div><i class="fas fa-headset"></i><span>{{ translate("يسعدنا التواصل معكِ", "We're here to help") }}</span></div>
        </div>
      </section>

      <section v-if="userRole === 'admin'" class="admin-master-panel content-width">
        <div class="panel-card">
          <h3>
            {{
              isEditing
                ? translate("✨ تعديل بيانات التصميم", "✨ Edit design")
                : translate("➕ تسجيل تصميم جديد", "➕ Add a new design")
            }}
          </h3>
          <div class="admin-inputs">
            <div class="field">
              <label>{{ translate("اسم الموديل", "Product name") }}</label>
              <input
                v-model="form.name"
                type="text"
                :placeholder="translate('مثلاً: عباية ملكي', 'e.g. Royal abaya')"
              />
            </div>
            <div class="field">
              <label>{{ translate("الوصف", "Description") }}</label>
              <input
                v-model="form.description"
                type="text"
                :placeholder="translate('نوع القماش...', 'Fabric type...')"
              />
            </div>
            <div class="field">
              <label>{{ translate("السعر (EGP)", "Price (EGP)") }}</label>
              <input v-model="form.price" type="number" placeholder="0.00" />
            </div>
            <div class="field">
              <label>{{ translate("اسم ملف الصورة", "Image file name") }}</label>
              <input v-model="form.image" type="text" placeholder="725.jpg" />
            </div>
          </div>
          <div class="panel-btns">
            <button
              @click="isEditing ? updateItem() : addItem()"
              class="btn-save"
            >
              {{
                isEditing
                  ? translate("تأكيد التعديلات", "Save changes")
                  : translate("نشر التصميم", "Publish design")
              }}
            </button>
            <button v-if="isEditing" @click="resetForm" class="btn-cancel">
              {{ translate("إلغاء", "Cancel") }}
            </button>
          </div>
        </div>
      </section>

      <section id="new-arrivals" class="products-section content-width">
        <div class="section-heading section-heading-row">
          <div>
            <span class="section-eyebrow">{{ translate("مختارة لكِ", "Picked for you") }}</span>
            <h2>{{ translate("أحدث التصاميم", "New arrivals") }}</h2>
          </div>
          <span class="product-count">{{ filteredCollection.length }} {{ translate("تصميم", "designs") }}</span>
        </div>
        <div v-if="filteredCollection.length" class="collection-grid">
          <article
            v-for="item in filteredCollection"
            :key="item.id"
            class="product-card"
          >
            <div class="product-image">
              <img
                :src="getImageUrl(item.displayType === 'slider' ? item.images?.[0] : item.image)"
                :alt="item.name || translate('تصميم من الأصلي', 'Al Asly design')"
              />
              <span class="product-badge">{{ translate("الأصلي", "AL ASLY") }}</span>
              <div class="product-overlay">
                <div v-if="userRole === 'admin'" class="admin-actions">
                  <button @click="editItem(item)" class="act-btn edit">
                    {{ translate("تعديل", "Edit") }}
                  </button>
                  <button @click="deleteItem(collection.indexOf(item))" class="act-btn del">
                    {{ translate("حذف", "Delete") }}
                  </button>
                </div>
                <button v-else @click="addToCart(item)" class="act-btn add-cart">
                  <i class="fas fa-shopping-bag"></i>
                  {{ translate("إضافة للسلة", "Add to cart") }}
                </button>
              </div>
            </div>
            <div class="product-meta">
              <span class="product-category">{{ translate("مجموعة الأصلي", "Al Asly collection") }}</span>
              <h3>{{ item.name || translate("تصميم مميز", "Featured design") }}</h3>
              <p class="desc">
                {{ item.description || translate("اختيار أنيق من مجموعة الأصلي.", "A refined choice from the Al Asly collection.") }}
              </p>
              <div class="product-card-bottom">
                <p class="price">{{ item.price }} <span>EGP</span></p>
                <span class="product-rating" aria-label="5 stars">★★★★★</span>
              </div>
            </div>
          </article>
        </div>
        <p v-else class="empty-search">
          {{ translate("لا توجد تصاميم تطابق بحثك.", "No designs match your search.") }}
        </p>
      </section>

      <section class="brand-story">
        <div class="brand-story-image">
          <img src="../assets/images/abay3.jpg" alt="Al Asly fashion detail" />
        </div>
        <div class="brand-story-copy">
          <span class="section-eyebrow">{{ translate("حكاية الأصلي", "The Al Asly story") }}</span>
          <h2>{{ translate("تفاصيل تحكي عنكِ", "Made to feel like you") }}</h2>
          <p>{{ translate("نختار كل تصميم بعناية، من أول لمسة قماش لآخر تفصيلة، لتكون إطلالتك مميزة ومريحة.", "Every design is thoughtfully selected, from the feel of the fabric to the final detail, so you can feel comfortable and unmistakably yourself.") }}</p>
          <a href="#collections" class="story-link">
            {{ translate("اكتشفي مجموعتنا", "Explore our collections") }}
            <i class="fas fa-arrow-left"></i>
          </a>
        </div>
      </section>
    </main>

    <footer id="contact" class="site-footer">
      <div class="footer-main content-width">
        <div class="footer-brand">
          <img src="../assets/images/aslyfashion.png" alt="Al Asly Fashion" />
          <p>{{ translate("الأصالة في كل خيط، وأناقة تدوم.", "Authenticity in every stitch. Elegance that lasts.") }}</p>
        </div>
        <div class="footer-links">
          <h3>{{ translate("روابط سريعة", "Quick links") }}</h3>
          <a href="#top">{{ translate("الرئيسية", "Home") }}</a>
          <a href="#collections">{{ translate("المجموعات", "Collections") }}</a>
          <a href="#new-arrivals">{{ translate("أحدث التصاميم", "New arrivals") }}</a>
        </div>
        <div class="footer-contact">
          <h3>{{ translate("تواصلي معنا", "Get in touch") }}</h3>
          <p>{{ translate("القاهرة - باب الشعرية - 37 شارع الجيش", "Cairo - Bab El-Shaaria - 37 El-Geish Street") }}</p>
          <p>{{ translate("أعلى عمارة أبو الفداء - بجوار مترو باب الشعرية", "Above Abu El-Feda Building - next to Bab El-Shaaria Metro") }}</p>
          <div class="social-icons-row">
            <a href="https://maps.google.com" target="_blank" rel="noreferrer" class="social-box maps-box" aria-label="Google Maps">
              <i class="fas fa-map-marker-alt"></i>
            </a>
            <a href="https://chat.whatsapp.com/BQLG3cWKLKy03DAuinlANq" target="_blank" rel="noreferrer" class="social-box whatsapp-box" aria-label="WhatsApp">
              <i class="fab fa-whatsapp"></i>
            </a>
            <a href="https://t.me/aslyfashion1" target="_blank" rel="noreferrer" class="social-box telegram-box" aria-label="Telegram">
              <i class="fab fa-telegram-plane"></i>
            </a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© {{ new Date().getFullYear() }} AL ASLY LUXURY</p>
        <span>{{ translate("الأصالة في كل خيط", "Authenticity in every stitch") }}</span>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useRouter } from "vue-router";
import { direction, translate } from "../i18n";

const router = useRouter();
const userRole = ref("visitor");
const cartCount = ref(0);
const isEditing = ref(false);
const searchQuery = ref("");

const collection = ref([]);
const filteredCollection = computed(() => {
  const query = searchQuery.value.trim().toLowerCase();
  if (!query) return collection.value;

  return collection.value.filter((item) =>
    [item.name, item.description].some((value) =>
      String(value || "").toLowerCase().includes(query),
    ),
  );
});

const form = ref({ id: null, name: "", description: "", price: "", image: "" });

// حفظ الداتا
const saveCollection = () => {
  localStorage.setItem("alAslyCollection", JSON.stringify(collection.value));
};

// تحديث عداد السلة
const updateCartCount = () => {
  const cart = JSON.parse(localStorage.getItem("alAslyCart")) || [];
  cartCount.value = cart.length;
};

onMounted(() => {
  userRole.value = localStorage.getItem("userRole") || "visitor";
  updateCartCount();

  const saved = localStorage.getItem("alAslyCollection");
  if (saved) {
    collection.value = JSON.parse(saved);
  } else {
    collection.value = [
      {
        id: 1,
        name: "عباية ملكية مطرزة",
        description: "حرير خليجي فاخر مع تطريز يدوي أصلي.",
        price: 1250,
        image: "abay1.jpg",
      },
    ];
  }
});

const addToCart = (item) => {
  let cart = JSON.parse(localStorage.getItem("alAslyCart")) || [];

  const existingItem = cart.find((i) => i.id === item.id);
  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...item, quantity: 1 });
  }

  localStorage.setItem("alAslyCart", JSON.stringify(cart));
  updateCartCount();
  alert(
    translate(
      `تمت إضافة ${item.name} إلى السلة بنجاح ✅`,
      `${item.name} was added to your cart ✅`,
    ),
  );
};

const getImageUrl = (source) => {
  if (!source) return "https://via.placeholder.com/500x800?text=No+Image";

  // إذا كانت الصورة تبدأ بـ data: فهي مرفوعة من الجهاز (Base64) ويجب عرضها مباشرة
  if (source.startsWith("data:")) {
    return source;
  }

  // إذا كان مجرد اسم ملف (مثل 725.jpg)، نبحث عنه في مجلد assets
  try {
    return new URL(`../assets/images/${source}`, import.meta.url).href;
  } catch (e) {
    // في حال فشل المسارين، نرجع رابط الصورة الأصلي أو صورة مؤقتة
    return source;
  }
};

const logout = () => {
  localStorage.removeItem("userRole");
  userRole.value = "visitor";
  router.push("/");
};

// Admin Functions
const addItem = () => {
  if (form.value.name) {
    collection.value.push({ ...form.value, id: Date.now() });
    saveCollection();
    resetForm();
  }
};

const editItem = (item) => {
  isEditing.value = true;
  form.value = { ...item };
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const updateItem = () => {
  const idx = collection.value.findIndex((i) => i.id === form.value.id);
  if (idx !== -1) {
    collection.value[idx] = { ...form.value };
    saveCollection();
    resetForm();
  }
};

const deleteItem = (idx) => {
  if (
    confirm(
      translate(
        "هل أنت متأكد من حذف هذا التصميم؟",
        "Are you sure you want to delete this design?",
      ),
    )
  ) {
    collection.value.splice(idx, 1);
    saveCollection();
  }
};

const resetForm = () => {
  form.value = { id: null, name: "", description: "", price: "", image: "" };
  isEditing.value = false;
};
</script>
<style scoped>
.storefront {
  --ink: #27211e;
  --muted: #7a7169;
  --gold: #c7a86a;
  --paper: #f8f6f2;
  color: var(--ink);
  background: #fff;
  font-family: "Cairo", sans-serif;
}

.content-width {
  width: min(1200px, calc(100% - 48px));
  margin-inline: auto;
}

.service-strip {
  color: #f8f5ef;
  background: #29221f;
  font-size: 12px;
}

.service-strip-inner {
  display: flex;
  justify-content: space-between;
  width: min(1200px, calc(100% - 48px));
  min-height: 34px;
  align-items: center;
  margin: 0 auto;
}

.site-header {
  background: #fff;
  border-bottom: 1px solid #eee9e1;
}

.header-inner {
  display: grid;
  grid-template-columns: 190px minmax(240px, 1fr) 220px;
  align-items: center;
  gap: 34px;
  width: min(1200px, calc(100% - 48px));
  min-height: 100px;
  margin: 0 auto;
}

.brand-link {
  display: flex;
  align-items: center;
}

.brand-link img {
  display: block;
  width: 170px;
  max-height: 72px;
  object-fit: contain;
}

.search-form {
  display: flex;
  height: 46px;
  overflow: hidden;
  border: 1px solid #e5dfd6;
  border-radius: 3px;
  background: #fff;
}

.search-form input {
  flex: 1;
  min-width: 0;
  padding: 0 16px;
  color: var(--ink);
  border: 0;
  outline: 0;
  background: transparent;
  font: inherit;
}

.search-form input::placeholder {
  color: #a29b94;
}

.search-form button {
  width: 50px;
  color: #fff;
  background: var(--gold);
  border: 0;
  cursor: pointer;
}

.header-actions {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 22px;
}

.header-action {
  position: relative;
  display: grid;
  justify-items: center;
  gap: 4px;
  color: var(--ink);
  font-size: 12px;
  text-decoration: none;
}

.header-action i {
  font-size: 21px;
}

.header-action:hover,
.nav-category-links a:hover {
  color: #9a7437;
}

.cart-count {
  position: absolute;
  top: -8px;
  inset-inline-start: -9px;
  display: grid;
  min-width: 18px;
  height: 18px;
  place-items: center;
  color: #fff;
  background: #9a7437;
  border-radius: 50%;
  font-size: 10px;
}

.logout-btn {
  padding: 8px 12px;
  color: #fff;
  background: #29221f;
  border: 0;
  border-radius: 3px;
  font: inherit;
  cursor: pointer;
}

.category-nav {
  border-bottom: 1px solid #eee9e1;
  background: #fff;
}

.category-nav-inner {
  display: flex;
  align-items: stretch;
  gap: 26px;
  width: min(1200px, calc(100% - 48px));
  min-height: 54px;
  margin: 0 auto;
}

.category-menu-link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 0 24px;
  color: #fff;
  background: #9a7437;
  font-weight: 700;
  text-decoration: none;
}

.nav-category-links {
  display: flex;
  align-items: center;
  gap: 30px;
}

.nav-category-links a {
  color: #49413b;
  font-size: 14px;
  text-decoration: none;
  transition: color 0.2s;
}

.hero-banner {
  position: relative;
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  align-items: center;
  min-height: 420px;
  overflow: hidden;
  background: #f0e8dc;
}

.hero-copy {
  z-index: 1;
  max-width: 570px;
  padding: 50px clamp(28px, 7vw, 110px);
}

.hero-kicker,
.section-eyebrow {
  display: block;
  margin-bottom: 10px;
  color: #987742;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 1px;
}

.hero-copy h1 {
  margin: 0;
  color: #2c2521;
  font-size: clamp(36px, 5vw, 62px);
  font-weight: 700;
  line-height: 1.25;
}

.hero-copy p {
  max-width: 450px;
  margin: 16px 0 26px;
  color: #665d56;
  font-size: 16px;
  line-height: 1.9;
}

.hero-button,
.story-link {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: #fff;
  background: #29221f;
  text-decoration: none;
  transition: background 0.2s, transform 0.2s;
}

.hero-button {
  padding: 13px 22px;
  font-size: 14px;
}

.hero-button:hover,
.story-link:hover {
  color: #fff;
  background: #9a7437;
  transform: translateY(-2px);
}

.hero-button i,
.category-card-copy i,
.story-link i {
  font-size: 12px;
}

.hero-pagination {
  display: flex;
  gap: 7px;
  margin-top: 34px;
}

.hero-pagination span {
  width: 7px;
  height: 7px;
  background: #c7bcae;
  border-radius: 50%;
}

.hero-pagination span.active {
  width: 22px;
  background: #9a7437;
  border-radius: 8px;
}

.hero-image {
  position: relative;
  height: 420px;
  overflow: hidden;
}

.hero-image::after {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgb(0 0 0 / 8%), transparent 60%);
  content: "";
}

.hero-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 34%;
}

.hero-image-label {
  position: absolute;
  z-index: 1;
  right: 24px;
  bottom: 24px;
  display: grid;
  gap: 3px;
  padding: 12px 18px;
  color: #fff;
  background: rgb(41 34 31 / 82%);
}

.hero-image-label span {
  color: #e5cd9e;
  font-size: 11px;
}

.hero-image-label strong {
  font-size: 15px;
}

.hero-decoration {
  position: absolute;
  z-index: 0;
  top: 50%;
  inset-inline-start: 29%;
  color: rgb(154 116 55 / 7%);
  font-family: "Playfair Display", serif;
  font-size: clamp(100px, 18vw, 250px);
  font-weight: 700;
  line-height: 1;
  pointer-events: none;
  transform: translateY(-50%);
}

.collections-section {
  padding-block: 72px 66px;
}

.section-heading {
  margin-bottom: 28px;
  text-align: center;
}

.section-heading h2,
.brand-story-copy h2 {
  margin: 0;
  color: #302924;
  font-size: clamp(25px, 3vw, 36px);
  font-weight: 700;
}

.section-heading p {
  margin: 8px 0 0;
  color: var(--muted);
}

.category-cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.category-card {
  position: relative;
  display: block;
  height: 280px;
  overflow: hidden;
  color: #fff;
  background: #e9e2d8;
  text-decoration: none;
}

.category-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.45s;
}

.category-card:hover img {
  transform: scale(1.04);
}

.category-card-shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(0deg, rgb(25 20 17 / 72%), transparent 65%);
}

.category-card-copy {
  position: absolute;
  right: 20px;
  bottom: 18px;
  left: 20px;
  display: grid;
  gap: 4px;
}

.category-card-copy strong {
  font-size: 20px;
}

.category-card-copy small {
  color: #eee2cd;
  font-size: 12px;
}

.benefits-strip {
  background: var(--paper);
  border-block: 1px solid #eee9e1;
}

.benefits-inner {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  padding-block: 22px;
}

.benefits-inner > div {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  color: #574b3f;
  font-size: 14px;
}

.benefits-inner i {
  color: #9a7437;
  font-size: 19px;
}

.admin-master-panel {
  padding-block: 44px 0;
}

.panel-card {
  padding: 24px;
  background: var(--paper);
  border: 1px solid #eee9e1;
}

.panel-card h3 {
  margin-top: 0;
}

.admin-inputs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.field {
  display: grid;
  gap: 6px;
}

.field input {
  min-height: 42px;
  padding: 8px 12px;
  border: 1px solid #ddd5c9;
  border-radius: 3px;
  font: inherit;
}

.panel-btns {
  display: flex;
  gap: 10px;
  margin-top: 18px;
}

.btn-save,
.btn-cancel {
  padding: 10px 18px;
  border: 0;
  font: inherit;
  cursor: pointer;
}

.btn-save {
  color: #fff;
  background: #29221f;
}

.btn-cancel {
  color: var(--ink);
  background: #e9e2d8;
}

.products-section {
  padding-block: 70px 84px;
}

.section-heading-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  text-align: start;
}

.section-heading-row h2 {
  margin: 0;
}

.product-count {
  padding-bottom: 4px;
  color: var(--muted);
  font-size: 13px;
}

.collection-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
  justify-items: center;
  gap: 18px;
}

.product-card {
  width: 100%;
  max-width: 300px;
  min-width: 0;
  overflow: hidden;
  background: #fff;
  border: 1px solid #eee9e1;
  transition: box-shadow 0.25s, transform 0.25s;
}

.product-card:hover {
  box-shadow: 0 12px 28px rgb(42 34 20 / 10%);
  transform: translateY(-3px);
}

.product-image {
  position: relative;
  height: 320px;
  overflow: hidden;
  background: #f2eee8;
}

.product-image > img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s;
}

.product-card:hover .product-image > img {
  transform: scale(1.035);
}

.product-badge {
  position: absolute;
  top: 12px;
  inset-inline-start: 12px;
  padding: 5px 9px;
  color: #fff;
  background: #29221f;
  font-size: 10px;
  letter-spacing: 1px;
}

.product-overlay {
  position: absolute;
  inset: auto 0 0;
  display: flex;
  justify-content: center;
  padding: 12px;
  background: linear-gradient(transparent, rgb(0 0 0 / 45%));
  opacity: 0;
  transition: opacity 0.2s;
}

.product-card:hover .product-overlay,
.product-card:focus-within .product-overlay {
  opacity: 1;
}

.act-btn {
  padding: 10px 18px;
  color: #fff;
  background: #29221f;
  border: 1px solid rgb(255 255 255 / 45%);
  cursor: pointer;
  font: inherit;
}

.act-btn.del {
  background: #8b2323;
}

.product-meta {
  padding: 16px 15px 14px;
}

.product-category {
  color: #9a7437;
  font-size: 11px;
}

.product-meta h3 {
  margin: 4px 0;
  color: #302924;
  font-size: 16px;
  font-weight: 700;
}

.desc {
  min-height: 24px;
  margin: 0;
  overflow: hidden;
  color: var(--muted);
  font-size: 12px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.product-card-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 12px;
}

.price {
  margin: 0;
  color: #9a7437;
  font-size: 18px;
  font-weight: 700;
}

.price span {
  font-size: 12px;
}

.product-rating {
  color: #c7a86a;
  font-size: 13px;
  letter-spacing: 1px;
}

.empty-search {
  padding: 36px;
  color: var(--muted);
  background: var(--paper);
  text-align: center;
}

.brand-story {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 350px;
  background: #f0e8dc;
}

.brand-story-image {
  min-height: 350px;
  overflow: hidden;
}

.brand-story-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 35%;
}

.brand-story-copy {
  align-self: center;
  max-width: 620px;
  padding: 48px clamp(28px, 7vw, 100px);
}

.brand-story-copy p {
  margin: 14px 0 22px;
  color: #665d56;
  line-height: 1.9;
}

.story-link {
  padding: 10px 16px;
  font-size: 13px;
}

.site-footer {
  color: #eee9e1;
  background: #29221f;
}

.footer-main {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr 1.3fr;
  gap: 50px;
  padding-block: 54px;
}

.footer-brand img {
  width: 175px;
  padding: 6px;
  background: #fff;
}

.footer-brand p,
.footer-contact p {
  color: #c4b9ab;
  font-size: 13px;
  line-height: 1.8;
}

.footer-links,
.footer-contact {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}

.footer-links h3,
.footer-contact h3 {
  margin: 0 0 7px;
  color: #e4c990;
  font-size: 16px;
}

.footer-links a {
  color: #c4b9ab;
  font-size: 13px;
  text-decoration: none;
}

.footer-links a:hover {
  color: #fff;
}

.footer-contact p {
  margin: 0;
}

.social-icons-row {
  display: flex;
  gap: 10px;
  margin-top: 8px;
}

.social-box {
  display: grid;
  width: 34px;
  height: 34px;
  place-items: center;
  color: #29221f;
  background: #e4c990;
  border-radius: 50%;
  text-decoration: none;
  transition: transform 0.2s;
}

.social-box:hover {
  transform: translateY(-2px);
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 16px max(24px, calc((100% - 1200px) / 2));
  color: #b8ad9f;
  border-top: 1px solid rgb(255 255 255 / 12%);
  font-size: 11px;
}

.footer-bottom p {
  margin: 0;
}

@media (max-width: 900px) {
  .header-inner {
    grid-template-columns: 150px minmax(180px, 1fr) 180px;
    gap: 18px;
  }

  .brand-link img {
    width: 145px;
  }

  .category-nav-inner {
    gap: 16px;
  }

  .nav-category-links {
    gap: 18px;
  }

  .collection-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .content-width,
  .service-strip-inner,
  .header-inner,
  .category-nav-inner {
    width: min(100% - 30px, 1200px);
  }

  .service-strip-inner {
    min-height: 30px;
    font-size: 10px;
  }

  .header-inner {
    grid-template-columns: 1fr auto;
    gap: 12px;
    padding-block: 12px;
  }

  .brand-link {
    grid-column: 1;
    grid-row: 1;
  }

  .brand-link img {
    width: 125px;
  }

  .header-actions {
    grid-column: 2;
    grid-row: 1;
    gap: 13px;
  }

  .header-action {
    font-size: 10px;
  }

  .header-action i {
    font-size: 18px;
  }

  .search-form {
    grid-column: 1 / -1;
    grid-row: 2;
    height: 42px;
  }

  .category-nav-inner {
    gap: 10px;
    min-height: 48px;
  }

  .category-menu-link {
    flex-shrink: 0;
    padding-inline: 12px;
    font-size: 12px;
  }

  .nav-category-links {
    gap: 16px;
    overflow-x: auto;
    white-space: nowrap;
  }

  .nav-category-links a {
    font-size: 11px;
  }

  .hero-banner {
    grid-template-columns: 1fr;
  }

  .hero-image {
    grid-row: 1;
    height: 280px;
  }

  .hero-copy {
    grid-row: 2;
    padding: 28px 24px 34px;
  }

  .hero-copy h1 {
    font-size: 35px;
  }

  .hero-copy p {
    margin-block: 10px 18px;
    font-size: 14px;
  }

  .hero-pagination,
  .hero-decoration {
    display: none;
  }

  .collections-section,
  .products-section {
    padding-block: 48px;
  }

  .category-cards {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .category-card {
    height: 230px;
  }

  .benefits-inner {
    grid-template-columns: 1fr;
    gap: 14px;
    padding-block: 18px;
  }

  .benefits-inner > div {
    justify-content: flex-start;
  }

  .admin-inputs {
    grid-template-columns: 1fr;
  }

  .collection-grid {
    gap: 10px;
  }

  .product-image {
    height: 230px;
  }

  .product-meta {
    padding: 12px 10px;
  }

  .product-meta h3 {
    font-size: 14px;
  }

  .desc {
    font-size: 11px;
  }

  .price {
    font-size: 15px;
  }

  .product-rating {
    font-size: 10px;
  }

  .product-overlay {
    opacity: 1;
  }

  .act-btn {
    padding: 7px 10px;
    font-size: 11px;
  }

  .brand-story {
    grid-template-columns: 1fr;
  }

  .brand-story-image {
    min-height: 270px;
    height: 270px;
  }

  .brand-story-copy {
    padding: 32px 24px;
  }

  .footer-main {
    grid-template-columns: 1fr;
    gap: 30px;
    padding-block: 38px;
  }

  .footer-bottom {
    flex-direction: column;
    padding-inline: 15px;
    text-align: center;
  }
}
</style>
