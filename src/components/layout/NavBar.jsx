import './NavBar.css';
import { useI18n } from '../../i18n/I18nContext';
import Button from '../ui/Button';

function NavBar() {
    const { t } = useI18n();

    return (
        <div className="navBar">
            <div>
                <h1 className="textWordmark">{t('name.title')}</h1>
            </div>
            <div>
                <ul>
                    <li>
                        <a className="textNavigation" href="#workId">{t('navBar.work')}</a>
                    </li>
                    <li>
                        <a className="textNavigation" href="#serviceId">{t('navBar.services')}</a>
                    </li>
                    <li>
                        <a className="textNavigation" href="#serviceTwoId">{t('navBar.about')}</a>
                    </li>
                    <li>
                        <a className="textNavigation" href="#collaborateId">{t('navBar.contact')}</a>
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
