import './NavBar.css';
import './NavBarMobile.css'
import { useI18n } from '../../i18n/I18nContext';
import Button from '../ui/Button';
import { useNavigate } from 'react-router-dom';
import { useReveal } from '../../hooks/useReveal'
import useScreenSize from '../../hooks/useScreenSize'

function NavBar() {
    const { t } = useI18n();
    const navigate = useNavigate()
    const { ref, isVisible } = useReveal({ threshold: 0.05 })
    const { isMobile } = useScreenSize()

    const scrollToSection = (sectionId) => {
        navigate('/')

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                document.getElementById(sectionId)?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                })
            })
        })
    }

    const goToWork = () => scrollToSection('workId')
    const goToServices = () => scrollToSection('serviceId')

    return (
        <div ref={ref} className={`navBar reveal ${isVisible ? 'is-visible' : ''}`}>
            <div className="reveal-item" style={{ '--item-delay': '40ms' }}>
                <h1 className="textWordmark" onClick={() => navigate('/')}>{t('name.title')}</h1>
            </div>
            {!isMobile && <div className="reveal-item" style={{ '--item-delay': '120ms' }}>
                <ul>
                    <li>
                        <a className="textNavigation" onClick={goToWork}>{t('navBar.work')}</a>
                    </li>
                    <li>
                        <a className="textNavigation" onClick={goToServices}>{t('navBar.services')}</a>
                    </li>
                    <li>
                        <a className="textNavigation" onClick={() => navigate('/about-page')}>{t('navBar.about')}</a>
                    </li>
                    <li>
                        <a className="textNavigation" onClick={() => navigate('/contact-page')}>{t('navBar.contact')}</a>
                    </li>
                </ul>
            </div>}
            <div className="reveal-item" style={{ '--item-delay': '200ms' }}>
                <Button text={t('navBar.letsTalk')} onClick={() => navigate('/contact-page')} />
            </div>
        </div>
    )
}

export default NavBar
