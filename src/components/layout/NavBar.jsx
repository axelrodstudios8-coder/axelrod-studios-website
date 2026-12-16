import './NavBar.css';
import { useI18n } from '../../i18n/I18nContext';
import Button from '../ui/Button';
import { useNavigate } from 'react-router-dom';

function NavBar() {
    const { t } = useI18n();
    const navigate = useNavigate()

    return (
        <div className="navBar">
            <div>
                <h1 className="textWordmark" onClick={() => navigate('/')}>{t('name.title')}</h1>
            </div>
            <div>
                <ul>
                    <li>
                        <a className="textNavigation" onClick={() => navigate('/project-details')}>{t('navBar.work')}</a>
                    </li>
                    <li>
                        <a className="textNavigation" onClick={() => navigate('/services-page')}>{t('navBar.services')}</a>
                    </li>
                    <li>
                        <a className="textNavigation" onClick={() => navigate('/about-page')}>{t('navBar.about')}</a>
                    </li>
                    <li>
                        <a className="textNavigation" onClick={() => navigate('/contact-page')}>{t('navBar.contact')}</a>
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
