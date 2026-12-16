import './ExploreWork.css'
import NavBar from '../components/layout/NavBar'
import ExploreHeader from '../components/layout/ExploreHeader'
import ExploreMainSection from '../components/sections/ExploreWork/ExploreMainSection'
import Collaborate from '../components/layout/Collaborate'
import Footer from '../components/layout/Footer'
import { useI18n } from '../i18n/I18nContext'

function ExploreWork() {
    const {t} = useI18n()

    return (
        <div className='exploreWork'>
            <NavBar />
            <ExploreHeader title={t('workSection.boxOneCaption')} subtitle={t('workSection.headerSubtitle')}/>
            <ExploreMainSection />
            <Collaborate />
            <Footer />
        </div>
    )
}

export default ExploreWork