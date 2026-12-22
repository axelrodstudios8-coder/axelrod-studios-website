import './ExploreMainSection.css'
import './ExploreMainSectionMobile.css'
import './ExploreMainSectionTab.css'
// import { useI18n } from '../../../i18n/I18nContext'
import Work from '../Work/Work'
import MainSectionHeader from './MainSectionHeader'

function ExploreMainSection() {
    // const {t} = useI18n()

    return (
        <div className='exploreMainSection'>
            {/* <div className='mainSectionHeader'>
                <div>{t('workSection.tabOne')}</div>
                <div>{t('workSection.tabTwo')}</div>
                <div>{t('workSection.tabThree')}</div>
            </div> */}
            <MainSectionHeader />
            <Work className='work--no-top-padding' showTitle={false} />
        </div>
    )
}

export default ExploreMainSection
