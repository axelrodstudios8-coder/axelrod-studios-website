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

            <div className='tab'>
                <div>{t('workSection.tabTwo')}</div>
                <div className='underLine'></div>
            </div>

            {/* {isCompact ? (
                <div className='tab'>
                    <div>{t('workSection.tabTwo')}</div>
                    <div className='underLine'></div>
                </div>
            ) : (
                <div>{t('workSection.tabTwo')}</div>
            )} */}

            <div className='tab'>
                <div>{t('workSection.tabThree')}</div>
                <div className='underLine'></div>
            </div>

            {/* {isCompact ? (
                <div className='tab'>
                    <div>{t('workSection.tabThree')}</div>
                    <div className='underLine'></div>
                </div>
            ) : (
                <div>{t('workSection.tabThree')}</div>
            )} */}
        </div>
    )
}

export default MainSectionHeader
