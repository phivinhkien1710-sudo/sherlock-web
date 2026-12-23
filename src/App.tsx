import { Routes, Route } from "react-router"
import { HomePage } from "./pages/HomePage"
import { SignInPage } from "./pages/SignInPage"

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/sign-in" element={<SignInPage />} />
    </Routes>
  )
}

export default App