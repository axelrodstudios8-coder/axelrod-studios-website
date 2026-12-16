import './MainSectionHeader.css'
import { useI18n } from '../../../i18n/I18nContext'

function MainSectionHeader() {
    const {t} = useI18n()

    return (
        <div className='mainSectionHeader'>
                <div>{t('workSection.tabOne')}</div>
                <div>{t('workSection.tabTwo')}</div>
                <div>{t('workSection.tabThree')}</div>
            </div>
    )
}

export default MainSectionHeader