import Manager from './components/Manager'
import Navbar from './components/Navbar'
import Tracker from './components/Tracker'
import Footer from './components/Footer'

function App() {

  return (
    <>
     <Navbar />
     <div className='min-h-[80vh]'>
     <Manager/>
     </div>
     <Tracker/>
     <Footer/>
    </>
  )
}

export default App
