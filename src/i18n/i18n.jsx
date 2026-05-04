import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  resources: {
    ru: {
      translation: {
        brands: "Бренды",
        delivery: "Доставка",
        return: "Возврат",
        docs: "Документация",
        contacts: "Контакты",
        catalog: "Каталог",
        search: "Поиск...",
        
      }
    },
    en: {
      translation: {
        brands: "Brands",
        delivery: "Delivery",
        return: "Return",
        docs: "Documentation",
        contacts: "Contacts",
        catalog: "Catalog",
        search: "Search..."
      }
    }
  },
  lng: "ru",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false
  }
});

export default i18n;