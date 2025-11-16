
import './App.css'
import Agenc from './components/Agenc/Agenc '
import Banner from './components/Banner/Banner'
import Development from './components/Development/Developrment'
import Footer from './components/Footer/footer'
import Navbar from './components/Navbar/Navbar'
import Review from './components/Review/Review'
import Service from './components/Service/Service'
import Success from './components/Success/Success'
import Work from './components/Work/Work'

function App() {

  return (
    <>
    <Navbar/>
    <Banner/>
    <Success/>
    <Service/>
    <Work/>
    <Agenc/>
    <Review/>
    <Development/>
    <Footer/>
    </>
  )
}

export default App
