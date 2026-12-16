import './ExploreHeader.css'

function ExploreHeader({ title, titleLineTwo, subtitle }) {

    return (
        <div className='exploreHeader'>
            <div>{title}</div>
            <div>{titleLineTwo}</div>
            <div>{subtitle}</div>
        </div>
    )
}

export default ExploreHeader