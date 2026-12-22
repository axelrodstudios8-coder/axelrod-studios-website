import './ContactBody.css'
import './ContactBodyMobile.css'
import './ContactBodyTab.css'
import ContactCard from './ContactCard'
import { useI18n } from '../../../i18n/I18nContext'

function ContactBody() {
    const {t} = useI18n()

    return (
        <div className='contactBody'>
            <div>
                <div>{t('contactPage.sectionLeftTitle')}</div>
                <div>{t('contactPage.sectionLeftSubtitle')}</div>
                <ContactCard />
            </div>
            <div></div>
        </div>
    )
}

export default ContactBody