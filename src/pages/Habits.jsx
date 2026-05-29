import Sidebar from "../components/Sidebar"
import HabitForm from "../components/HabitForm"
import HabitList from "../components/HabitList"

import { useHabits } from "../context/HabitContext"

function Habits() {
  const {
    filteredHabits,
    addHabit,
    toggleHabit,
    deleteHabit,
    filter,
    setFilter,
  } = useHabits()

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 p-4 sm:p-6 md:p-8">
        <h1 className="text-4xl font-bold text-gray-800">
          Habits
        </h1>

        <p className="text-gray-500 mt-2">
          Manage your daily habits.
        </p>

        <HabitForm addHabit={addHabit} />

        <div className="flex flex-wrap gap-3 mt-8">
          <button
            onClick={() => setFilter("All")}
            className={`px-4 py-2 rounded-xl ${
              filter === "All"
                ? "bg-purple-600 text-white"
                : "bg-white"
            }`}
          >
            All
          </button>

          <button
            onClick={() => setFilter("Completed")}
            className={`px-4 py-2 rounded-xl ${
              filter === "Completed"
                ? "bg-green-600 text-white"
                : "bg-white"
            }`}
          >
            Completed
          </button>

          <button
            onClick={() => setFilter("Pending")}
            className={`px-4 py-2 rounded-xl ${
              filter === "Pending"
                ? "bg-orange-500 text-white"
                : "bg-white"
            }`}
          >
            Pending
          </button>
        </div>

        <HabitList
          habits={filteredHabits}
          toggleHabit={toggleHabit}
          deleteHabit={deleteHabit}
        />
      </div>
    </div>
  )
}

export default Habits