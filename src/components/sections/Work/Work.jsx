import './Work.css'
import { useI18n } from '../../../i18n/I18nContext'
import workOne from '../../../assets/workOne.svg'
import workTwo from '../../../assets/workTwo.svg'

function Work() {
    const {t} = useI18n()

    return (
        <div id='workId' className='work'>
            <div>
                <h1>{t('workSection.boxOneCaption')}</h1>
            </div>
            <div>
                <div>
                    <img src={workOne} />
                    <br />
                    <div>{t('workSection.boxOneProject')}</div>
                    <div>{t('workSection.boxOneProjectSubtitle')}</div>
                </div>
                <div>
                    <img src={workTwo} />
                    <br />
                    <div>{t('workSection.boxTwoProject')}</div>
                    <div>{t('workSection.boxTwoProjectSubtitle')}</div>
                </div>
            </div>
        </div>
    )
}

export default Work
