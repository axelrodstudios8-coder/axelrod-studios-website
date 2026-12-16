import './ServicesPage.css'
import { useI18n } from '../i18n/I18nContext'
import NavBar from '../components/layout/NavBar'
import ExploreHeader from '../components/layout/ExploreHeader'
import Collaborate from '../components/layout/Collaborate'
import Footer from '../components/layout/Footer'
import ServicesCommonSection from '../components/sections/Services/Services'
import ServiceTwo from '../components/sections/Work/ServiceTwo'

function ServicesPage() {
    const {t} = useI18n()

    return (
        <div className='servicesPage'>
            <NavBar/>
            <ExploreHeader title={t('serviceSection.serviceCaptionLineOne')} titleLineTwo={t('serviceSection.serviceCatpionLineTwo')} subtitle={t('servicesPage.servicesSubtitle')} />
            <ServicesCommonSection title={t('servicesPage.commonTitleOne')} subtitle={t('servicesPage.commonSubTitleOne')} textOne={t('servicesPage.commonServiceUXOne')} textTwo={t('servicesPage.commonServiceUXTwo')} textThree={t('servicesPage.commonServiceUXThree')} />
            <ServicesCommonSection title={t('servicesPage.commonTitleThree')} subtitle={t('servicesPage.commonSubTitleThree')} textOne={t('servicesPage.commonServiceFrontendOne')} textTwo={t('servicesPage.commonServiceFrontendTwo')} textThree={t('servicesPage.commonServiceFrontendThree')} showBoxes={true} />
            <ServicesCommonSection title={t('servicesPage.commonTitleTwo')} subtitle={t('servicesPage.commonSubTitleTwo')} textOne={t('servicesPage.commonServiceBackendOne')} textTwo={t('servicesPage.commonServiceBackendTwo')} textThree={t('servicesPage.commonServiceBackendThree')} border={true} />
            <ServiceTwo />
            <Collaborate />
            <Footer />
        </div>
    )
}

export default ServicesPage