import './Service.css'
import './ServiceMobile.css'
import './ServiceTab.css'
import { useI18n } from '../../../i18n/I18nContext'
import { useReveal } from '../../../hooks/useReveal'
import { useNavigate } from 'react-router-dom'
import Button from '../../ui/Button'

function Service() {
    const {t} = useI18n()
    const { ref, isVisible } = useReveal()
    const navigate = useNavigate()

    return (
        <div ref={ref} id='serviceId' className={`service reveal ${isVisible ? 'is-visible' : ''}`}>
            <h1 className="reveal-item" style={{ '--item-delay': '60ms' }}>{t('serviceSection.serviceCaptionLineOne')}</h1>
            <h1 className="reveal-item" style={{ '--item-delay': '120ms' }}>{t('serviceSection.serviceCatpionLineTwo')}</h1>
            <div className="serviceButtonWrapper reveal-item" style={{ '--item-delay': '180ms' }}>
                <Button
                    text="Explore services"
                    onClick={() => navigate('/services-page')}
                    className="serviceButton"
                />
            </div>
            <div>
                <div className="reveal-item" style={{ '--item-delay': '220ms' }}>
                    <div className='section'></div>
                    <div className='title'>{t('serviceSection.serviceOne')}</div>
                    <div className='subtitle'>{t('serviceSection.serviceOneSubtitle')}</div>
                    <div className='additionalSubtitle'>{t('serviceSection.servicesAdditionalOne')}</div>
                </div>
                <div className="reveal-item" style={{ '--item-delay': '320ms' }}>
                    <div className='section'></div>
                    <div className='title'>{t('serviceSection.serviceTwo')}</div>
                    <div className='subtitle'>{t('serviceSection.serviceTwoSubtitle')}</div>
                    <div className='additionalSubtitle'>{t('serviceSection.servicesAdditionalTwo')}</div>
                </div>
                <div className="reveal-item" style={{ '--item-delay': '420ms' }}>
                   <div className='section'></div>
                    <div className='title'>{t('serviceSection.serviceThree')}</div>
                    <div className='subtitle'>{t('serviceSection.serviceThreeSubtitle')}</div>
                    <div className='additionalSubtitle'>{t('serviceSection.servicesAdditionalThree')}</div>
                </div>
            </div>
        </div>
    )
}

export default Service
