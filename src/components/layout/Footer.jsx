import './Footer.css';
import { useI18n } from '../../i18n/I18nContext';
// import Button from '../ui/Button';

function Footer() {
    const { t } = useI18n();

    return (
        <div className="footer">
            <div>
                <h1 className="textWordmark">{t('name.title')}</h1>
            </div>
            <div>
                {t('footerSection.middleFooter')}
            </div>
            <div>
                `{t('footerSection.copyRight')}{t('name.title')}`
            </div>
        </div>
    )
}

export default Footer
