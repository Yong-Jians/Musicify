import { useState , useEffect} from 'react'

import LoginPage from './Login.jsx'
import SignupPage from "./Signin.jsx"
import MainPage from "./mainpage.jsx"
import NavbarProp from './navbar.jsx'
import ErrorPage from './ErrorPage.jsx'
import HomePage from './HomePage.jsx'
import LoadingScreen from './LoadingScreen.jsx'

import './App.css'
import { Route, Routes } from 'react-router'

function App() {
  const [Page, SetPage] = useState("Main")
  const [backendStatus, setBackend] = useState(false)

  async function pollBackendStatus() {
    while (true) {
      const controller = new AbortController()

      const timeout = setTimeout(() => {
        controller.abort()
      }, 25000)


      try {

        const response = await fetch("/api/Health", {
          signal: controller.signal
        })

        const data = await response.json()

        if (response.ok && data.status === "ready") {
          setBackend(true)
          break
        }

      } catch (err) {

        console.log("Loading backend.....")
      } finally {
        clearTimeout(timeout)
      }

      await new Promise(resolve => setTimeout(resolve, 5000))
    }
  }

  useEffect(() => {
    pollBackendStatus()
  }, [])



  return (
    <div>
      {backendStatus === true ? (
        <div>
               <NavbarProp />


      <Routes>
        <Route path='/' element={<HomePage />}></Route>
        <Route path='/Login' element={<LoginPage />}></Route>
        <Route path='/Sign' element={<SignupPage />}></Route>
        <Route path='/Home' element={<MainPage />}></Route>
        <Route path="*" element={<ErrorPage />} />
      </Routes>

        </div>
      ) : (
        <LoadingScreen/>
      )}
 
    </div>
  )
}

export default App
