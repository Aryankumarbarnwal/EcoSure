import i18n from "i18next"
import { initReactI18next } from "react-i18next"

const resources = {
  en: {
    translation: {
      howToSteps: "How to Steps",
      standards: "Standards",
      accreditations: "Accreditations",
      aboutOCI: "About OCI",
      aboutUs: "About Us",
      fees: "Fees",
      contact: "Contact",
      language: "Language"
    }
  },
  hi: {
    translation: {
      howToSteps: "कैसे करें",
      standards: "मानक",
      accreditations: "प्रमाणन",
      aboutOCI: "ओसीआई के बारे में",
      aboutUs: "हमारे बारे में",
      fees: "शुल्क",
      contact: "संपर्क करें",
      language: "भाषा"
    }
  }
}

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false
  }
})

export default i18n
