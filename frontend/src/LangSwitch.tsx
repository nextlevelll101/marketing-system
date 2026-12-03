import { useI18n, type Lang } from './i18n/I18nProvider'

const OPTIONS: { value: Lang; label: string }[] = [
  { value: 'ar', label: 'عربي' },
  { value: 'en', label: 'English' },
]

export function LangSwitch() {
  const { lang, setLang, t } = useI18n()
  return (
    <div className="lang-switch" role="group" aria-label={t('lang.label')}>
      {OPTIONS.map((o) => (
        <button key={o.value} type="button" lang={o.value} aria-pressed={lang === o.value} onClick={() => setLang(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  )
}
