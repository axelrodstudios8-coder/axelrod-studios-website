import './Footer.css';
import { useI18n } from '../../i18n/I18nContext';
// import Button from '../ui/Button';
import { useReveal } from '../../hooks/useReveal'

function Footer() {
    const { t } = useI18n();
    const { ref, isVisible } = useReveal({ threshold: 0.05 })

    return (
        <div ref={ref} className={`footer reveal ${isVisible ? 'is-visible' : ''}`}>
            <div className="reveal-item" style={{ '--item-delay': '40ms' }}>
                <h1 className="textWordmark">{t('name.title')}</h1>
            </div>
            <div className="reveal-item" style={{ '--item-delay': '120ms' }}>
                {t('footerSection.middleFooter')}
            </div>
            <div className="reveal-item" style={{ '--item-delay': '200ms' }}>
                `{t('footerSection.copyRight')}{t('name.title')}`
            </div>
        </div>
    )
}

export default Footer
