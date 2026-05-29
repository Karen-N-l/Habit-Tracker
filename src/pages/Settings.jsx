import { useEffect, useState } from "react"

import Sidebar from "../components/Sidebar"

function Settings() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true"
  })

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }

    localStorage.setItem(
      "darkMode",
      darkMode
    )
  }, [darkMode])

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900 transition">
      <Sidebar />

      <div className="flex-1 p-4 sm:p-6 md:p-8">
        <h1 className="text-4xl font-bold text-gray-800 dark:text-white">
          Settings
        </h1>

        <p className="text-gray-500 dark:text-gray-300 mt-2">
          Customize your application experience.
        </p>

        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm mt-10">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-800 dark:text-white">
                Dark Mode
              </h2>

              <p className="text-gray-500 dark:text-gray-300 mt-1">
                Enable dark theme across the app.
              </p>
            </div>

            <button
              onClick={() =>
                setDarkMode(!darkMode)
              }
              className={`w-16 h-8 rounded-full transition flex items-center px-1 ${
                darkMode
                  ? "bg-purple-600 justify-end"
                  : "bg-gray-300 justify-start"
              }`}
            >
              <div className="bg-white w-6 h-6 rounded-full" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings