import './Hero.css'
import chromeSculpture from '../../../assets/chromeSculpture.svg'
import { useI18n } from '../../../i18n/I18nContext'
import Button from '../../ui/Button';
import { useNavigate } from 'react-router-dom';
import { useReveal } from '../../../hooks/useReveal'

function Hero() {
    const { t } = useI18n();
    const navigate = useNavigate()
    const { ref, isVisible } = useReveal({ threshold: 0.12 })

    return (
        <div ref={ref} className={`hero reveal ${isVisible ? 'is-visible' : ''}`}>
            <div className="hero-copy">
                <div className="textDisplay reveal-item" style={{ '--item-delay': '80ms' }}>
                    {t('heroSection.lineOne')}
                    <br />
                    {t('heroSection.lineTwo')}
                    <br />
                    {t('heroSection.lineThree')}
                </div>
                <div className="reveal-item" style={{ '--item-delay': '220ms' }}>
                    <div className="textBodyLarge">
                        {t('heroSection.subtitleOne')}
                        <br />
                        {t('heroSection.subtitleTwo')}
                    </div>
                    <br />
                    <Button text={t('heroSection.heroButtonText')} onClick={() => 
                        navigate('/work-screen')
                    } className='heroButton'/>
                </div>
            </div>
            <div className="hero-art reveal-item" style={{ '--item-delay': '140ms' }}>
                <img src={chromeSculpture} height={490} />
            </div>
        </div>
    )
}

export default Hero
