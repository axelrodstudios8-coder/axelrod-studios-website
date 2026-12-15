import './ExploreWork.css'
import NavBar from '../components/layout/NavBar'
import ExploreHeader from '../components/sections/ExploreWork/ExploreHeader'
import ExploreMainSection from '../components/sections/ExploreWork/ExploreMainSection'
import Collaborate from '../components/layout/Collaborate'
import Footer from '../components/layout/Footer'

function ExploreWork() {
    return (
        <div className='exploreWork'>
            <NavBar />
            <ExploreHeader />
            <ExploreMainSection />
            <Collaborate />
            <Footer />
        </div>
    )
}

export default ExploreWork