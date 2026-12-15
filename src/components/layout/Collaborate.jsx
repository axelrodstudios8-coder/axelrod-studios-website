import'./Collaborate.css'
import { useI18n } from '../../i18n/I18nContext'
import Button from '../ui/Button'

function Collaborate() {
    const {t} = useI18n()

    return (
        <div id='collaborateId' className='collaborate'>
            <div>{t('collaborateSection.collaborateSection')}</div>
            <div>{t('collaborateSection.collaborateSectionTwo')}</div>
            <div>{t('collaborateSection.collaborateTitle')}</div>
            <Button text={t('collaborateSection.collaborateButtonLable')}  onClick={() => {}} className='heroButton'/>
        </div>
    )
}

export default Collaborate