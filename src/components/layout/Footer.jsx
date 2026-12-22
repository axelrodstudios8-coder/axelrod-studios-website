import './Footer.css';
import './FooterMobile.css'
import './FooterTab.css'
import { useI18n } from '../../i18n/I18nContext';
// import Button from '../ui/Button';
import { useReveal } from '../../hooks/useReveal'
import useScreenSize from '../../hooks/useScreenSize';

function Footer() {
    const { t } = useI18n();
    const { ref, isVisible } = useReveal({ threshold: 0.05 })
    const { isMobile } = useScreenSize()
    const [firstName, ...remainingName] = t('name.title').split(' ')

    return (
        <div ref={ref} className={`footer reveal ${isVisible ? 'is-visible' : ''}`}>
            <div className="reveal-item" style={{ '--item-delay': '40ms' }}>
                <h1 className="textWordmark">{t('name.title')}</h1>
            </div>
            <div className="reveal-item" style={{ '--item-delay': '120ms' }}>
                {t('footerSection.middleFooter')}
            </div>
            <div className="reveal-item" style={{ '--item-delay': '200ms' }}>
                {isMobile ? (
                    <div className='copyRightColumn'>
                        <span className='copyRightLine'>
                            <span className='copyRightSymbol'>{t('footerSection.copyRight').trim()}</span>
                            <span>{firstName}</span>
                        </span>
                        <span className='copyRightLine'>
                            <span className='copyRightSymbol' aria-hidden='true'></span>
                            <span>{remainingName.join(' ')}</span>
                        </span>
                    </div>
                ) : (
                    <>
                        {t('footerSection.copyRight')}
                        {t('name.title')}
                    </>
                )}
            </div>
        </div>
    )
}

export default Footer
