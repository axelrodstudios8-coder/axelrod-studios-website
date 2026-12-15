import './ExploreMainSection.css'
import { useI18n } from '../../../i18n/I18nContext'
import Work from '../Work/Work'

function ExploreMainSection() {
    const {t} = useI18n()

    return (
        <div className='exploreMainSection'>
            <div className='mainSectionHeader'>
                <div>{t('workSection.tabOne')}</div>
                <div>{t('workSection.tabTwo')}</div>
                <div>{t('workSection.tabThree')}</div>
            </div>
            {/* <div className='mainSectionContent'>

            </div> */}
            <Work />
        </div>
    )
}

export default ExploreMainSection