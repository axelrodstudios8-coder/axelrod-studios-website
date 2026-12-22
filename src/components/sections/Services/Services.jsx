import './Services.css'
import './ServicesMobile.css'
import './ServicesTab.css'

function ServicesCommonSection({ title, subtitle, textOne, textTwo, textThree, showBoxes = false, border = false }) {

    return (
        <div className='mainDiv'>
            <div className={`servicesCommonSection ${showBoxes ? 'servicesCommonSection--boxes' : ''}`}>
                <div>{title}</div>
                <div>{subtitle}</div>
            {showBoxes ? (
                <div className='boxes'>
                    <div>{textOne}</div>
                    <div>{textTwo}</div>
                    <div>{textThree}</div>
                </div>
            ) : (
                <div>
                    <div>{textOne}</div>
                    <div>{textTwo}</div>
                    <div>{textThree}</div>
                </div>
            )}
            </div>
            {border && <div className='border'></div>}
        </div>
    )
}

export default ServicesCommonSection
