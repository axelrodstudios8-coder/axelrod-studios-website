import './ProjectDetailsIdea.css'
import './ProjectDetailsIdeaMobile.css'
import './ProjectDetailsIdeaTab.css'

function ProjectDetailsIdea({ caption, subtitle, cartTitleOne, cartTitleTwo, cartTitleThree, cardSubTitleOne, cardSubtitleTwo, cardSubtitleThree }) {
    
    return (
        <div className='projectDetailsIdea'>
            <div>{caption}</div>
            <div>{subtitle}</div>
            <div>
                <div className='ideaCard'>
                    <div className='ideaCardTitle'>{cartTitleOne}</div>
                    <div className='ideaCardSubtitle'>{cardSubTitleOne}</div>
                </div>
                <div className='ideaCard'>
                    <div className='ideaCardTitle'>{cartTitleTwo}</div>
                    <div className='ideaCardSubtitle'>{cardSubtitleTwo}</div>
                </div>
                <div className='ideaCard'>
                    <div className='ideaCardTitle'>{cartTitleThree}</div>
                    <div className='ideaCardSubtitle'>{cardSubtitleThree}</div>
                </div>
            </div>
        </div>
    )
}

export default ProjectDetailsIdea
