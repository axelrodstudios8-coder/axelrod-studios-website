import './Collaborate.css'
import './CollaborateMobile.css'
import './CollaborateTab.css'
import { useI18n } from '../../i18n/I18nContext'
import Button from '../ui/Button'
import { useReveal } from '../../hooks/useReveal'
import { useNavigate } from 'react-router-dom'

function Collaborate() {
    const {t} = useI18n()
    const { ref, isVisible } = useReveal()
    const navigate = useNavigate()

    return (
        <div ref={ref} id='collaborateId' className={`collaborate reveal ${isVisible ? 'is-visible' : ''}`}>
            <div className="reveal-item" style={{ '--item-delay': '60ms' }}>{t('collaborateSection.collaborateSection')}</div>
            <div className="reveal-item" style={{ '--item-delay': '130ms' }}>{t('collaborateSection.collaborateSectionTwo')}</div>
            <div className="reveal-item" style={{ '--item-delay': '220ms' }}>{t('collaborateSection.collaborateTitle')}</div>
            <div className="reveal-item" style={{ '--item-delay': '320ms' }}><Button text={t('collaborateSection.collaborateButtonLable')} onClick={() => navigate('/contact-page')} className='heroButton'/></div>
        </div>
    )
}

export default Collaborate
