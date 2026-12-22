import './ServiceTwo.css'
import './ServiceTwoMobile.css'
import './ServiceTwoTab.css'
import { useI18n } from '../../../i18n/I18nContext'
import { useReveal } from '../../../hooks/useReveal'

function ServiceTwo() {

    const {t} = useI18n()
    const { ref, isVisible } = useReveal()

    return (
        <div ref={ref} id='serviceTwoId' className={`serviceTwo reveal ${isVisible ? 'is-visible' : ''}`}>
            <h1 className="reveal-item" style={{ '--item-delay': '60ms' }}>{t('serviceTwoSection.serviceCaptionLineOne')}</h1>
            <div>
                <div className="reveal-item" style={{ '--item-delay': '180ms' }}>
                    <div className='sectionTwo'></div>
                    <div className='titleTwo'>{t('serviceTwoSection.serviceOne')}</div>
                    <div className='subtitleTwo'>{t('serviceTwoSection.serviceOneSubtitle')}</div>
                    <div className='additionalSubtitleTwo'>{t('serviceTwoSection.servicesAdditionalOne')}</div>
                </div>
                <div className="reveal-item" style={{ '--item-delay': '280ms' }}>
                    <div className='sectionTwo'></div>
                    <div className='titleTwo'>{t('serviceTwoSection.serviceTwo')}</div>
                    <div className='subtitleTwo'>{t('serviceTwoSection.serviceTwoSubtitle')}</div>
                    <div className='additionalSubtitleTwo'>{t('serviceTwoSection.servicesAdditionalTwo')}</div>
                </div>
                <div className="reveal-item" style={{ '--item-delay': '380ms' }}>
                    <div className='sectionTwo'></div>
                    <div className='titleTwo'>{t('serviceTwoSection.serviceThree')}</div>
                    <div className='subtitleTwo'>{t('serviceTwoSection.serviceThreeSubtitle')}</div>
                    <div className='additionalSubtitleTwo'>{t('serviceTwoSection.servicesAdditionalThree')}</div>
                </div>
                <div className="reveal-item" style={{ '--item-delay': '480ms' }}>
                    <div className='sectionTwo'></div>
                    <div className='titleTwo'>{t('serviceTwoSection.serviceFour')}</div>
                    <div className='subtitleTwo'>{t('serviceTwoSection.serviceFourSubtitle')}</div>
                    <div className='additionalSubtitleTwo'>{t('serviceTwoSection.servicesAdditionalFour')}</div>
                </div>
            </div>
        </div>
    )
}

export default ServiceTwo
