import { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import PublicLayout from './components/layout/PublicLayout'
import Home from './pages/Home'
import { testApiConnection, testDatabaseConnection } from './services/testApi'

export default function App() {

  useEffect(() => {
    testApiConnection().catch(() => {}) 
  }, [])

  useEffect(() => {
  testDatabaseConnection().catch(() => {})
}, [])

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}