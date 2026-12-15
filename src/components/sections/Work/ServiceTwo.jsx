import './ServiceTwo.css'
import { useI18n } from '../../../i18n/I18nContext'

function ServiceTwo() {

    const {t} = useI18n()

    return (
        <div id='serviceTwoId' className='serviceTwo'>
            <h1 marginBottom='20px'>{t('serviceTwoSection.serviceCaptionLineOne')}</h1>
            <div>
                <div>
                    <div className='sectionTwo'></div>
                    <div className='titleTwo'>{t('serviceTwoSection.serviceOne')}</div>
                    <div className='subtitleTwo'>{t('serviceTwoSection.serviceOneSubtitle')}</div>
                    <div className='additionalSubtitleTwo'>{t('serviceTwoSection.servicesAdditionalOne')}</div>
                </div>
                <div>
                    <div className='sectionTwo'></div>
                    <div className='titleTwo'>{t('serviceTwoSection.serviceTwo')}</div>
                    <div className='subtitleTwo'>{t('serviceTwoSection.serviceTwoSubtitle')}</div>
                    <div className='additionalSubtitleTwo'>{t('serviceTwoSection.servicesAdditionalTwo')}</div>
                </div>
                <div>
                    <div className='sectionTwo'></div>
                    <div className='titleTwo'>{t('serviceTwoSection.serviceThree')}</div>
                    <div className='subtitleTwo'>{t('serviceTwoSection.serviceThreeSubtitle')}</div>
                    <div className='additionalSubtitleTwo'>{t('serviceTwoSection.servicesAdditionalThree')}</div>
                </div>
                <div>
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