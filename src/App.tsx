import { Routes, Route } from "react-router"
import { HomePage } from "./pages/HomePage"
import { SignInPage } from "./pages/SignInPage"
import { SplashPage } from "./pages/SplashPage"

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/sign-in" element={<SignInPage />} />
      <Route path="/splash" element={<SplashPage />} />
    </Routes>
  )
}

export default App