import './AboutScreen.css'
import NavBar from '../components/layout/NavBar'
import ExploreHeader from '../components/layout/ExploreHeader'
import AboutContent from '../components/sections/About/AboutContent'
import ProjectDetailsIdea from '../components/layout/ProjectDetailsIdea'
import Collaborate from '../components/layout/Collaborate'
import Footer from '../components/layout/Footer'
import { useI18n } from '../i18n/I18nContext'

function AboutScreen() {
    const {t} = useI18n()

    return (
        <div className='aboutScreen'>
            <NavBar />
            <ExploreHeader title={t('aboutPage.headerTile')} subtitle={t('aboutPage.headerSubtitle')} />
            <AboutContent />
            <ProjectDetailsIdea caption={t('aboutPage.insightTitle')} cartTitleOne={t('aboutPage.insightBoxOneTitle')} cartTitleTwo={t('aboutPage.insightBoxTwoTitle')} cartTitleThree={t('aboutPage.insightBoxThreeTitle')} cardSubTitleOne={t('aboutPage.insightBoxOneSubtitle')} cardSubtitleTwo={t('aboutPage.insightBoxTwoSubtitle')} cardSubtitleThree={t('aboutPage.insightBoxThreeSubtitle')} />
            <Collaborate />
            <Footer />
        </div>
    )
}

export default AboutScreen