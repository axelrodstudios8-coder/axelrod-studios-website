import './WorkScreen.css'
import NavBar from '../components/layout/NavBar'
import Hero from '../components/sections/Work/Hero'
import Work from '../components/sections/Work/Work'
import Service from '../components/sections/Work/Service'
import ServiceTwo from '../components/sections/Work/ServiceTwo'
import Studio from '../components/sections/Work/Studio'
import Collaborate from '../components/layout/Collaborate'
import Footer from '../components/layout/Footer'


function WorkScreen() {
    return (
        <div name="workScreen">
            <NavBar />
            <Hero />
            <Work />
            <Service />
            <ServiceTwo />
            <Studio />
            <Collaborate />
            <Footer />
        </div>
    )
}

export default WorkScreen