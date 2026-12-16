import './ProjectDetails.css'
import NavBar from '../components/layout/NavBar'
import ExploreHeader from '../components/layout/ExploreHeader'
import ProjectDetailsSection from '../components/sections/ProjectDetails/ProjectDetailsSection'
import ProjectDetailsIdea from '../components/layout/ProjectDetailsIdea'
import Collaborate from '../components/layout/Collaborate'
import Footer from '../components/layout/Footer'
import { useI18n } from '../i18n/I18nContext'
import { useLocation } from 'react-router-dom'

function ProjectDetails() {
    const {t} = useI18n()
    const location = useLocation()

    return (
        <div className='projectDetails'>
            <NavBar />
            <ExploreHeader title={t('projectDetais.headerCaption')} subtitle={t('projectDetais.headerSubtitle')}/>
            <ProjectDetailsSection  image={location.state?.image} />
            <ProjectDetailsIdea caption={t('projectDetais.ideaCaption')} subtitle={t('projectDetais.ideaSubtitle')} cartTitleOne={t('projectDetais.ideaBoxOneCaption')} cartTitleTwo={t('projectDetais.ideaBoxTwoCaption')} cartTitleThree={t('projectDetais.ideaBoxThreeCaption')} cardSubTitleOne={t('projectDetais.ideaBoxOneSubtitle')} cardSubtitleTwo={t('projectDetais.ideaBoxTwoSubtitle')} cardSubtitleThree={t('projectDetais.ideaBoxThreeSubtitle')} />
            <Collaborate />
            <Footer />
        </div>
    )
}

export default ProjectDetails