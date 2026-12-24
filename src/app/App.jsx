import WorkScreen from '../pages/WorkScreen'
import ExploreWork from '../pages/ExploreWork';
import ProjectDetails from '../pages/ProjectDetails';
import ServicesPage from '../pages/ServicesPage';
import AboutScreen from '../pages/AboutScreen';
import ContactScreen from '../pages/ContactScreen';
import '../App.css'
import {I18nProvider} from '../i18n/I18nContext'
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from 'react'

function ScrollToTop() {
    const { pathname } = useLocation()

    useEffect(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'auto'
        })
    }, [pathname])

    return null
}

function App() {
    return (
        <BrowserRouter>
        <ScrollToTop />
        <I18nProvider>
            <Routes>
                {/* <WorkScreen /> */}
                <Route path = '/' element = {<WorkScreen />} />
                <Route path = '/work-screen' element = {<ExploreWork />} />
                <Route path='/project-details' element = {<ProjectDetails />} />
                <Route path='/services-page' element = {<ServicesPage />} />
                <Route path='/about-page' element = {<AboutScreen />} />
                <Route path='/contact-page' element = {<ContactScreen />} />
            </Routes>
        </I18nProvider>
        </BrowserRouter>
    )
}

export default App
