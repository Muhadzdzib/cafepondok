import { useState } from 'react'
import './App.css'
import Header from './components/header.jsx'
import Stories from './pages/stories.jsx'
import Menu from './pages/menu.jsx'
import Gallery from './pages/gallery.jsx'
import Contact from './pages/contact.jsx'
import Footer from './components/footer.jsx'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Header/>
     <Stories/>
     <Menu/>
     <Gallery/>
     <Contact/>
     <Footer/>
    </>
  )
}

export default App
