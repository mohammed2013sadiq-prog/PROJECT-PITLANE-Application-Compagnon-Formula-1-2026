import { useI18n } from '../i18n/useI18n';
import type { Locale } from '../i18n/translations';

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useI18n();

  const cycle = () => {
    const next: Locale = locale === 'en' ? 'fr' : 'en';
    setLocale(next);
  };

  return (
    <button type="button" className="lang-switch" onClick={cycle} title={t('lang.fr') + ' / ' + t('lang.en')}>
      <span className="lang-switch__globe" aria-hidden>
        ◐
      </span>
      <span className="lang-switch__code">{locale.toUpperCase()}</span>
    </button>
  );
}
