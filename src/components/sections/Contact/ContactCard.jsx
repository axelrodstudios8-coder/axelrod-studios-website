import './ContactCard.css'
import { useI18n } from '../../../i18n/I18nContext'

function ContactCard() {
    const {t} = useI18n()

    return (
        <div className='contactCard'>
            <div>{t('contactPage.directContact')}</div>
            <div>{t('contactPage.email')}</div>
            <div>business@axelrodstudios.com</div>
            <div className='border'></div>
            <div>{t('contactPage.whatsApp')}</div>
            <div>+91 9831405393</div>
        </div>
    )
}

export default ContactCard