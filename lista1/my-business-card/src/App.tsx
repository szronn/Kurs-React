
import './App.css'
import Header from './components/header/Header'
import ContactInfoList from './components/contact-info/ContactInfo'
import Skills from './components/skills/Skills'
import AboutMe from './components/about-me/AboutMe'
import Segment from './components/segment/Segment'

function App() {
  return (
    <div className='card'>
      <Header/>
      <ContactInfoList />
      <Segment 
        title={'About me'}
        component = {<AboutMe />} 
      />
      <Segment 
        title={'Skills'} 
        component = {<Skills />}
      />
    </div>
  )
}

export default App
