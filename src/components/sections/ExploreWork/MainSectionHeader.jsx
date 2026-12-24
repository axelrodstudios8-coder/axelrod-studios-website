import './MainSectionHeader.css'
import './MainSectionHeaderMobile.css'
import './MainSectionHeaderTab.css'
import { useI18n } from '../../../i18n/I18nContext'
// import useScreenSize from '../../../hooks/useScreenSize'

function MainSectionHeader() {
    const {t} = useI18n()
    // const { isMobile, isTablet } = useScreenSize()
    // const isCompact = isMobile || isTablet

    return (
        <div className='mainSectionHeader'>
            <div className='tab'>
                <div>{t('workSection.tabOne')}</div>
                <div className='underLine'></div>
            </div>

        </div>
    )
}

export default MainSectionHeader
