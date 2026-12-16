import './ContactScreen.css'
import NavBar from '../components/layout/NavBar'
import ExploreHeader from '../components/layout/ExploreHeader'
import ContactBody from '../components/sections/Contact/ContactBody'
import Footer from '../components/layout/Footer'
import { useI18n } from '../i18n/I18nContext'

function ContactScreen() {
    const {t} = useI18n()

    return (
        <div className='contact'>
            <NavBar />
            <ExploreHeader title={t('contactPage.title')} subtitle={t('contactPage.subtitle')} />
            <ContactBody />
            <Footer />
        </div>
    )
}

export default ContactScreen