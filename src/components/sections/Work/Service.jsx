import './Service.css'
import { useI18n } from '../../../i18n/I18nContext'

function Service() {
    const {t} = useI18n()

    return (
        <div id='serviceId' className='service'>
            <h1 marginBottom='20px'>{t('serviceSection.serviceCaptionLineOne')}</h1>
            <h1>{t('serviceSection.serviceCatpionLineTwo')}</h1>
            <div>
                <div>
                    <div className='section'></div>
                    <div className='title'>{t('serviceSection.serviceOne')}</div>
                    <div className='subtitle'>{t('serviceSection.serviceOneSubtitle')}</div>
                    <div className='additionalSubtitle'>{t('serviceSection.servicesAdditionalOne')}</div>
                </div>
                <div>
                    <div className='section'></div>
                    <div className='title'>{t('serviceSection.serviceTwo')}</div>
                    <div className='subtitle'>{t('serviceSection.serviceTwoSubtitle')}</div>
                    <div className='additionalSubtitle'>{t('serviceSection.servicesAdditionalTwo')}</div>
                </div>
                <div>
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