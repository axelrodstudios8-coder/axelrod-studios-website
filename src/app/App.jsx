import WorkScreen from '../pages/WorkScreen'
import '../App.css'
import {I18nProvider} from '../i18n/I18nContext'

function App() {
    return (
        <>
        <I18nProvider>
            <WorkScreen />
        </I18nProvider>
        </>
    )
}

export default App
