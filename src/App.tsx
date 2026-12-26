import { Routes, Route } from 'react-router'
import { HomePage } from './pages/HomePage'
import { SignInPage } from './pages/SignInPage'
import { SplashPage } from './pages/SplashPage'
import { YardPage } from './pages/YardPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/sign-in" element={<SignInPage />} />
      <Route path="/splash" element={<SplashPage />} />
      <Route path="/yard" element={<YardPage />} />
    </Routes>
  )
}

export default App
