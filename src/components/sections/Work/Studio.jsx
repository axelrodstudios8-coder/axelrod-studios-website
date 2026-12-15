import './Studio.css'
import { useI18n } from '../../../i18n/I18nContext'

function Studio() {
    const {t} = useI18n()

    return (
        <div className='studio'>
            <h1>{t('studioSection.studioCaption')}</h1>
            <br/>
            <div>{t('studioSection.studioTitleOne')}</div>
            <div>{t('studioSection.studioTitleSecond')}</div>
        </div>
    )
}

export default Studio