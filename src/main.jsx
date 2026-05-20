import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css'
import App from './App.jsx'
import Sunday from './Sunday.jsx'
import { Monday } from './Monday.jsx'
import Mango from './Saturday.jsx'
import { Userdetails } from './Saturday.jsx'
import { ArrayTopic } from './ArrayTopic.jsx'
import { ObjectTopics } from './ObjectsTopics.jsx'
// import publicimg from "./assets/img2.jpg"
import FunctionTopic from './FunctionTopic.jsx'
import StateTopics from './StatesTopics.jsx'
import UseStateTopic from './UseStateTopics.jsx'
import Conditionredering from './usestatepractice/ Conditionredering.jsx'
import ToggleFunction from './usestatepractice/ToogleFunction.jsx'
import ControlledComponents from './FormHandling/ControlledComponents.jsx'
import FormAction from './FormAction.jsx'
import GetAPITopic from './GetAPITopic.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <Sunday />
    <Monday/>
    <Mango/>
    <Userdetails/>
    <ArrayTopic/>
    <ObjectTopics/>
    <img src= {publicimg} alt="publicimg" width={350}/>
    <img src='./img1.jpg' alt="publicimg" width={300}/>
    <FunctionTopic/> */}

{/* <Sunday/>
<Monday/>
  <StateTopics/>
  <UseStateTopic/>
<Conditionredering/>
<ToggleFunction/> */}
{/* <ControlledComponents/> */}

{/* <FormAction/> */}

<GetAPITopic/>


  </StrictMode>,
)
