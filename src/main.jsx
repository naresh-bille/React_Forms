import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'

import {Controlled_Forms} from './Controlled_forms.jsx'

import UncontrolledForms from './UncontrolledForms.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App /> <br /> <br />
    <Controlled_Forms/> <br /><br />
    <UncontrolledForms/>
  </StrictMode>,
)
