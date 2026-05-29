import { useState } from "react"

function HabitForm({ addHabit }) {
  const [habit, setHabit] = useState("")
  const [category, setCategory] = useState("Health")

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!habit.trim()) return

    addHabit(habit, category)

    setHabit("")
    setCategory("Health")
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-2xl shadow-sm mt-8"
    >
      <h2 className="text-xl font-bold text-gray-800 mb-6">
        Add New Habit
      </h2>

      <div className="flex flex-col lg:flex-row gap-4">
        <input
          type="text"
          placeholder="Enter a habit..."
          value={habit}
          onChange={(e) => setHabit(e.target.value)}
          className="flex-1 border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500"
        >
          <option>Health</option>
          <option>Fitness</option>
          <option>Study</option>
          <option>Work</option>
          <option>Personal</option>
        </select>

        <button
          type="submit"
          className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl transition"
        >
          Add Habit
        </button>
      </div>
    </form>
  )
}

export default HabitForm