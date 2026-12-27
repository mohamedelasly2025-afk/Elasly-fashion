import { computed, ref } from "vue";

const savedLanguage = localStorage.getItem("siteLanguage");

export const language = ref(savedLanguage === "en" ? "en" : "ar");
export const direction = computed(() =>
  language.value === "ar" ? "rtl" : "ltr",
);

export const translate = (arabic, english) =>
  language.value === "ar" ? arabic : english;

export const toggleLanguage = () => {
  language.value = language.value === "ar" ? "en" : "ar";
  localStorage.setItem("siteLanguage", language.value);
  document.documentElement.lang = language.value;
  document.documentElement.dir = direction.value;
};

document.documentElement.lang = language.value;
document.documentElement.dir = direction.value;
