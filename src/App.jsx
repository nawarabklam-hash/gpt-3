
import './App.css'

import Blog from './containers/blog/Blog'
import Footre from './containers/footer/Footre'
import Cta from './components/cta/Cta'
import Navbar from './components/navbar/Navbar'
import WhatGpt3 from './containers/whatGPT3/WhatGpt3'
import Header from './containers/header/Header'
import Features from './containers/features/Features'
import Possibililty from './containers/possibililty/Possibililty'
import Brand from './components/brand/Brand'
function App() {

  return (
    <div className='APP'>
      <div className='greadient-bg'>
        <div className='APP-header-navbar'>
        <Navbar />
        <Header />
        </div>
        <div>
          <Brand />
          <WhatGpt3 />
          <Features />
          <Possibililty />
          <Cta />
          <Blog />
          <Footre />

        </div>
        </div>
  
    


    </div>
    

  )
}

export default App
