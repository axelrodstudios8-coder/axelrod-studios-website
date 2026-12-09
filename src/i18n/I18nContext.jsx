import { createContext, useContext, useState, useEffect, useMemo } from "react";
import en from "../i18n/locales/en";

const translations = {en}

const I18nContext = createContext(null)

function getValue(object, path) {
  return path.split('.').reduce((value, key) => value?.[key], object)
}

export function I18nProvider({ children }) {
    const [locale, setLocale] = useState(() => localStorage.getItem('locale') || 'en')

    useEffect(() => {
        localStorage.setItem('locale', locale)
        document.documentElement.lang = locale
    }, [locale])

    const value = useMemo(() => {
        const dictionary = translations[locale] || translations.en

        return {
            locale,
            setLocale,
            t: (path) => getValue(dictionary, path) || path
        }
    }, [locale])

    return (
        <I18nContext.Provider value={value}>
            {children}
        </I18nContext.Provider>
    )
}

export function useI18n() {
  const context = useContext(I18nContext)

  if (!context) {
    throw new Error('useI18n must be used inside I18nProvider')
  }

  return context
}
