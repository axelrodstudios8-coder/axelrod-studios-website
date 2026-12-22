import './ProjectDetailsSection.css'
import './ProjectDetailsSectionMobile.css'
import './ProjectDetailsSectionTab.css'
import { useI18n } from '../../../i18n/I18nContext'

function ProjectDetailsSection({ image }) {
    const {t} = useI18n()

    return (
        <div className='projectDetailsSections'>
            <div>
                <img src={image} />
            </div>
            <div>
                <div>
                    <div>{t('projectDetais.scope')}</div>
                    <div>{t('projectDetais.scopeOne')}</div>
                </div>
                <div>
                    <div>{t('projectDetais.category')}</div>
                    <div>{t('projectDetais.scopeTwo')}</div>
                </div>
                <div>
                    <div>{t('projectDetais.status')}</div>
                    <div>{t('projectDetais.scropeThree')}</div>
                </div>
            </div>
        </div>
    )
}

export default ProjectDetailsSection