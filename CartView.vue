<template>
  <div class="main-wrapper" :dir="direction">
    <nav class="navbar">
      <div class="nav-container">
        <span class="nav-brand">AL ASLY LUXURY</span>
        <div class="nav-center-links">
          <router-link to="/" class="nav-item">
            {{ translate("الرئيسية", "Home") }}
          </router-link>
          <span class="nav-sep">|</span>
          <router-link to="/cart" class="nav-item active-link">
            {{ translate("حقيبة التسوق", "Shopping bag") }}
          </router-link>
        </div>
      </div>
    </nav>

    <main class="cart-main">
      <header class="cart-header">
        <h1>{{ translate("سلة المشتريات", "Shopping cart") }}</h1>
        <div class="gold-divider"></div>
      </header>

      <div v-if="cartItems.length === 0" class="empty-cart-section">
        <div class="empty-icon-wrapper">
          <i class="fas fa-shopping-bag"></i>
        </div>
        <p class="empty-msg">
          {{ translate("حقيبتك فارغة حالياً، ابدأي باكتشاف أحدث التصاميم.", "Your bag is empty. Discover our latest designs.") }}
        </p>
        <router-link to="/" class="return-btn">
          {{ translate("العودة للمتجر", "Return to store") }}
        </router-link>
      </div>

      <div v-else class="cart-content-grid">
        <div class="items-column">
          <div v-for="item in cartItems" :key="item.id" class="cart-item-card">
            <div class="item-img-box">
              <img :src="getImageUrl(item.image)" :alt="item.name" class="cart-thumb" />
            </div>

            <div class="item-details">
              <div class="item-header">
                <h3>{{ item.name }}</h3>
                <button class="remove-icon-btn" @click="removeItem(item.id)" :title="translate('حذف', 'Remove')">
                  <i class="fas fa-times"></i>
                </button>
              </div>
              <p class="item-price">{{ item.price }} EGP</p>
              
              <div class="item-footer">
                <div class="quantity-selector">
                  <button @click="decreaseQty(item)">-</button>
                  <span class="qty-value">{{ item.quantity }}</span>
                  <button @click="increaseQty(item)">+</button>
                </div>
                <div class="item-subtotal">
                  {{ item.price * item.quantity }} EGP
                </div>
              </div>
            </div>
          </div>
        </div>

        <aside class="order-summary-card">
          <h3>{{ translate("ملخص الطلب", "Order summary") }}</h3>
          <div class="summary-row">
            <span>{{ translate("عدد القطع:", "Items:") }}</span>
            <span>{{ cartItems.length }}</span>
          </div>
          <div class="summary-row total-row">
            <span>{{ translate("الإجمالي النهائي:", "Total:") }}</span>
            <span class="total-price">{{ totalPrice }} EGP</span>
          </div>
          <button class="checkout-whatsapp-btn">
            <i class="fab fa-whatsapp"></i>
            {{ translate("إتمام الطلب عبر واتساب", "Checkout via WhatsApp") }}
          </button>
          <p class="shipping-note">
            {{ translate("* يتم تحديد تكلفة الشحن عند التواصل", "* Shipping cost is confirmed when you contact us") }}
          </p>
        </aside>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { direction, translate } from "../i18n";

const cartItems = ref([]);

onMounted(() => {
  const savedCart = localStorage.getItem("alAslyCart");
  if (savedCart) cartItems.value = JSON.parse(savedCart);
});

const saveCart = () => localStorage.setItem("alAslyCart", JSON.stringify(cartItems.value));

const increaseQty = (item) => { item.quantity++; saveCart(); };
const decreaseQty = (item) => { 
  if (item.quantity > 1) item.quantity--; 
  else removeItem(item.id);
  saveCart(); 
};
const removeItem = (id) => {
  cartItems.value = cartItems.value.filter(item => item.id !== id);
  saveCart();
};

const totalPrice = computed(() => {
  return cartItems.value.reduce((total, item) => total + (item.price * item.quantity), 0);
});

const getImageUrl = (source) => {
  if (!source) return "https://via.placeholder.com/500x800?text=No+Image";
  
  // إذا كانت الصورة تبدأ بـ data: فهي مرفوعة من الجهاز (Base64) ويجب عرضها مباشرة
  if (source.startsWith('data:')) {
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
</script>

<style scoped>
/* التنسيقات العامة */
.main-wrapper { min-height: 100vh; background: #fcfcfc; font-family: 'serif'; color: #1a1a1a; }
.navbar { padding: 20px 8%; background: #fff; border-bottom: 1px solid #f0f0f0; }
.nav-container { display: flex; justify-content: space-between; align-items: center; }
.nav-brand { font-weight: bold; letter-spacing: 3px; color: #111; }
.nav-item { text-decoration: none; color: #888; transition: 0.3s; }
.active-link { color: #111; font-weight: bold; border-bottom: 2px solid #ddc26a; }

/* جسم السلة */
.cart-main { max-width: 1200px; margin: 40px auto; padding: 0 5%; }
.cart-header { text-align: center; margin-bottom: 50px; }
.cart-header h1 { font-size: 2.2rem; letter-spacing: 1px; }
.gold-divider { width: 50px; height: 2px; background: #ddc26a; margin: 15px auto; }

/* توزيع المحتوى */
.cart-content-grid { display: grid; grid-template-columns: 1fr 350px; gap: 40px; }

/* كرت المنتج الواحد */
.cart-item-card { 
  display: flex; 
  gap: 20px; 
  background: #fff; 
  padding: 20px; 
  margin-bottom: 20px; 
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.03);
}

.item-img-box { width: 120px; height: 160px; flex-shrink: 0; border-radius: 4px; overflow: hidden; }
.cart-thumb { width: 100%; height: 100%; object-fit: cover; }

.item-details { flex-grow: 1; display: flex; flex-direction: column; justify-content: space-between; }
.item-header { display: flex; justify-content: space-between; align-items: flex-start; }
.item-header h3 { font-size: 1.1rem; margin: 0; color: #333; }
.remove-icon-btn { background: none; border: none; color: #ccc; cursor: pointer; transition: 0.3s; }
.remove-icon-btn:hover { color: #8b2323; }

.item-price { color: #888; font-size: 0.95rem; margin: 5px 0; }

.item-footer { display: flex; justify-content: space-between; align-items: center; margin-top: 15px; }

/* متحكم الكمية */
.quantity-selector { display: flex; align-items: center; border: 1px solid #eee; border-radius: 4px; }
.quantity-selector button { width: 35px; height: 35px; border: none; background: #f9f9f9; cursor: pointer; }
.qty-value { padding: 0 15px; font-weight: bold; }

.item-subtotal { font-weight: bold; color: #8b2323; font-size: 1.1rem; }

/* كرت الملخص */
.order-summary-card { 
  background: #fff; 
  padding: 30px; 
  border-radius: 12px; 
  height: fit-content; 
  position: sticky; 
  top: 100px;
  border: 1px solid #f0f0f0;
}

.order-summary-card h3 { margin-top: 0; border-bottom: 1px solid #eee; padding-bottom: 15px; }
.summary-row { display: flex; justify-content: space-between; margin: 15px 0; color: #666; }
.total-row { border-top: 1px solid #eee; padding-top: 20px; color: #111; font-weight: bold; }
.total-price { color: #8b2323; font-size: 1.5rem; }

.checkout-whatsapp-btn { 
  width: 100%; 
  padding: 15px; 
  background: #25d366; 
  color: #fff; 
  border: none; 
  border-radius: 8px; 
  font-weight: bold; 
  cursor: pointer; 
  margin-top: 25px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.shipping-note { font-size: 0.8rem; color: #999; text-align: center; margin-top: 15px; }

/* حالة السلة الفارغة */
.empty-cart-section { padding: 80px 0; text-align: center; }
.empty-icon-wrapper { font-size: 4rem; color: #f0f0f0; margin-bottom: 20px; }
.return-btn { 
  display: inline-block; 
  margin-top: 25px; 
  padding: 12px 35px; 
  background: #111; 
  color: #ddc26a; 
  text-decoration: none; 
  border-radius: 4px; 
}

@media (max-width: 850px) {
  .cart-content-grid { grid-template-columns: 1fr; }
  .order-summary-card { position: static; }
}
</style>