import './Studio.css'
import './StudioMobile.css'
import './StudioTab.css'
import { useI18n } from '../../../i18n/I18nContext'
import { useReveal } from '../../../hooks/useReveal'

function Studio() {
    const {t} = useI18n()
    const { ref, isVisible } = useReveal()

    return (
        <div ref={ref} className={`studio reveal ${isVisible ? 'is-visible' : ''}`}>
            <h1 className="reveal-item" style={{ '--item-delay': '60ms' }}>{t('studioSection.studioCaption')}</h1>
            <br/>
            <div className="reveal-item" style={{ '--item-delay': '180ms' }}>{t('studioSection.studioTitleOne')}</div>
            <div className="reveal-item" style={{ '--item-delay': '260ms' }}>{t('studioSection.studioTitleSecond')}</div>
        </div>
    )
}

export default Studio
