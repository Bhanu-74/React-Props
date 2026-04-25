import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import './SampleDataDetails'
import SampleDataDetails from './SampleDataDetails'


var Data_Details=[
{
  text: 'welcome user',
  Description: 'sample description content one'
},
{
  text: 'react project',
  Description: 'learning react step by step guide'
},
{
  text: 'dashboard data',
  Description: 'shows analytics and reports summary'
},
{
  text: 'user management',
  Description: 'handles roles permissions and users'
},
{
  text: 'configuration setup',
  Description: 'system settings and configurations data'
}
]


//textName and Descriptions are DataDetails Component Properties
const App=()=> {
  return(
    <section>
      <ul>
      {
        Data_Details.map((eachObj,index)=>{
        const {text,Description} = eachObj;
          return(
            <SampleDataDetails key={index} textName={text}  description={Description}/>
          );  
        })
      }
      </ul>
    </section>
  );
}

export default App
