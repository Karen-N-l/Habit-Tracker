import { FiTrash2 } from "react-icons/fi"

function HabitItem({
  habit,
  toggleHabit,
  deleteHabit,
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-gray-200 rounded-2xl p-4 hover:shadow-sm transition bg-white">
      <div>
        <div className="flex items-center gap-3">
          <h3
            className={`font-semibold text-lg ${
              habit.completed
                ? "line-through text-gray-400"
                : "text-gray-800"
            }`}
          >
            {habit.name}
          </h3>

          <span className="bg-purple-100 text-purple-600 text-xs px-3 py-1 rounded-full">
            {habit.category}
          </span>
        </div>

        <p className="text-sm text-gray-500 mt-1">
          Daily Habit
        </p>
      </div>

      <div className="flex items-center gap-4">
        <input
          type="checkbox"
          checked={habit.completed}
          onChange={() => toggleHabit(habit.id)}
          className="w-5 h-5 accent-purple-600"
        />

        <button
          onClick={() => deleteHabit(habit.id)}
          className="bg-red-100 hover:bg-red-200 text-red-600 p-3 rounded-xl transition"
        >
          <FiTrash2 />
        </button>
      </div>
    </div>
  )
}

export default HabitItem