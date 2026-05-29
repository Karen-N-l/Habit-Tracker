import { BrowserRouter, Routes, Route } from "react-router-dom"

import Dashboard from "./pages/Dashboard"
import Habits from "./pages/Habits"
import Statistics from "./pages/Statistics"
import Calendar from "./pages/Calendar"
import Settings from "./pages/Settings"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/habits" element={<Habits />} />
        <Route
          path="/statistics"
          element={<Statistics />}
        />
        <Route
          path="/calendar"
          element={<Calendar />}
        />
        <Route
          path="/settings"
          element={<Settings />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App