import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from "react-redux"
import store from './components/Clase8/store.js'

createRoot(document.getElementById('root')).render(<Provider store={store}><App /></Provider>)
