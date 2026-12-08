import './NavBar.css';
import { useI18n } from '../../i18n/I18nContext';
import Button from '../ui/Button';

function NavBar() {
    const { t } = useI18n();

    return (
        <div className="navBar">
            <div>
                <h1>{t('name.title')}</h1>
            </div>
            <div>
                <ul>
                    <li>
                        <a href="#work">{t('navBar.work')}</a>
                    </li>
                    <li>
                        <a href="#services">{t('navBar.services')}</a>
                    </li>
                    <li>
                        <a href="#about">{t('navBar.about')}</a>
                    </li>
                    <li>
                        <a href="#contact">{t('navBar.contact')}</a>
                    </li>
                </ul>
            </div>
            <div>
                <Button text={t('navBar.letsTalk')} onClick={() => {}} />
            </div>
        </div>
    )
}

export default NavBar