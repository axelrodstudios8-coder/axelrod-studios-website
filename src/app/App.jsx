import WorkScreen from '../pages/WorkScreen'
import ExploreWork from '../pages/ExploreWork';
import '../App.css'
import {I18nProvider} from '../i18n/I18nContext'
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
    return (
        <BrowserRouter>
        <I18nProvider>
            <Routes>
                {/* <WorkScreen /> */}
                <Route path = '/' element = {<WorkScreen />} />
                <Route path = '/work-screen' element = {<ExploreWork />} />
            </Routes>
        </I18nProvider>
        </BrowserRouter>
    )
}

export default App
