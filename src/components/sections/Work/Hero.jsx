import './Hero.css'
import chromeSculpture from '../../../assets/chromeSculpture.svg'
import { useI18n } from '../../../i18n/I18nContext'
import Button from '../../ui/Button';
import { useNavigate } from 'react-router-dom';

function Hero() {
    const { t } = useI18n();
    const navigate = useNavigate()

    return (
        <div className='hero'>
            <div>
                <div className="textDisplay">
                    {t('heroSection.lineOne')}
                    <br />
                    {t('heroSection.lineTwo')}
                    <br />
                    {t('heroSection.lineThree')}
                </div>
                <div>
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
            <div>
                <img src={chromeSculpture} height={490} />
            </div>
        </div>
    )
}

export default Hero
