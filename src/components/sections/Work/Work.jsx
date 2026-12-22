import './Work.css'
import './WorkMobile.css'
import './WorkTab.css'
import { useI18n } from '../../../i18n/I18nContext'
import workOne from '../../../assets/workOne.svg'
import workTwo from '../../../assets/workTwo.svg'
import { useNavigate } from 'react-router-dom'
import { useReveal } from '../../../hooks/useReveal'
// import { useScreenSize } from '../../../hooks/useScreenSize'

function Work({ className = '', showTitle = true }) {
    const {t} = useI18n()
    const navigate = useNavigate()
    const { ref, isVisible } = useReveal()
    // const { isMobile, isTablet } = useScreenSize()

    return (
        <div ref={ref} id='workId' className={`work reveal ${isVisible ? 'is-visible' : ''} ${className}`}>
                <div className="reveal-item" style={{ '--item-delay': '60ms' }}>
                    {showTitle && (<h1>{t('workSection.boxOneCaption')}</h1>)}
                </div>
            <div className="work-cards">   
                <div className="reveal-item" style={{ '--item-delay': '180ms' }} onClick={() => navigate('/project-details', {
                    state: {image: workOne}
                })}>
                    <img src={workOne} />
                    <br />
                    <div>{t('workSection.boxOneProject')}</div>
                    <div>{t('workSection.boxOneProjectSubtitle')}</div>
                </div>
                <div className="reveal-item" style={{ '--item-delay': '300ms' }} onClick={() => navigate('/project-details', {
                    state: {image: workTwo}
                })}>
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
