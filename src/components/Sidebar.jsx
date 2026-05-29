import { useState } from "react"

import {
  FiMenu,
  FiX,
  FiHome,
  FiTarget,
  FiBarChart2,
  FiCalendar,
  FiSettings,
} from "react-icons/fi"

import { NavLink } from "react-router-dom"

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)

  const navItemClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
      isActive
        ? "bg-purple-100 text-purple-600 font-semibold"
        : "text-gray-700 hover:bg-gray-100"
    }`

  return (
    <>
      <div className="md:hidden fixed top-0 left-0 right-0 bg-white z-50 flex items-center justify-between px-4 py-4 shadow-sm">
        <h1 className="text-2xl font-bold text-purple-600">
          HabitTracker
        </h1>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-2xl text-gray-700"
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      <aside
        className={`
          fixed top-0 left-0 z-50
          h-full w-64 bg-white shadow-lg
          transform transition-transform duration-300
          ${
            isOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }
          md:translate-x-0 md:static
        `}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-10">
            <h1 className="text-2xl font-bold text-purple-600">
              HabitTracker
            </h1>

            <button
              onClick={() => setIsOpen(false)}
              className="md:hidden text-2xl"
            >
              <FiX />
            </button>
          </div>

          <ul className="space-y-4">
            <li>
              <NavLink
                to="/"
                onClick={() => setIsOpen(false)}
                className={navItemClass}
              >
                <FiHome />
                Dashboard
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/habits"
                onClick={() => setIsOpen(false)}
                className={navItemClass}
              >
                <FiTarget />
                Habits
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/statistics"
                onClick={() => setIsOpen(false)}
                className={navItemClass}
              >
                <FiBarChart2 />
                Statistics
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/calendar"
                onClick={() => setIsOpen(false)}
                className={navItemClass}
              >
                <FiCalendar />
                Calendar
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/settings"
                onClick={() => setIsOpen(false)}
                className={navItemClass}
              >
                <FiSettings />
                Settings
              </NavLink>
            </li>
          </ul>
        </div>
      </aside>

      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
        />
      )}
    </>
  )
}

export default Sidebar