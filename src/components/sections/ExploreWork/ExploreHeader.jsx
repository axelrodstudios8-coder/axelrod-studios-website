import './ExploreHeader.css'
import { useI18n } from '../../../i18n/I18nContext'

function ExploreHeader() {
    const {t} = useI18n()

    return (
        <div className='exploreHeader'>
            <div>{t('workSection.boxOneCaption')}</div>
            <div>{t('workSection.headerSubtitle')}</div>
        </div>
    )
}

export default ExploreHeader