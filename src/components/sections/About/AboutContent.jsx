import './AboutContent.css'
import './AboutContentMobile.css'
import './AboutContentTab.css'
import { useI18n } from '../../../i18n/I18nContext'
import chromeSculpture from '../../../assets/chromeSculpture.svg'

function AboutContent() {
    const {t} = useI18n()

    return (
        <div className='aboutContent'>
            <div>
                <div>{t('aboutPage.contentTitleOne')}</div>
                <div>{t('aboutPage.contentTitleTwo')}</div>
                <div>{t('aboutPage.contentSubtitle')}</div>
            </div>
            <div>
                <img src={chromeSculpture} height={350} />
            </div>
        </div>
    )
}

export default AboutContent