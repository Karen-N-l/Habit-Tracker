import Sidebar from "../components/Sidebar"

import { useHabits } from "../context/HabitContext"

function Calendar() {
  const { habits } = useHabits()

  const days = [
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
    "Sun",
  ]

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 p-4 sm:p-6 md:p-8">
        <h1 className="text-4xl font-bold text-gray-800">
          Calendar
        </h1>

        <p className="text-gray-500 mt-2">
          Track your weekly habit schedule.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-7 gap-4 mt-10">
          {days.map((day) => (
            <div
              key={day}
              className="bg-white rounded-2xl p-4 shadow-sm min-h-[300px]"
            >
              <h2 className="font-bold text-lg text-purple-600 mb-4">
                {day}
              </h2>

              <div className="space-y-3">
                {habits.length > 0 ? (
                  habits.map((habit) => (
                    <div
                      key={habit.id}
                      className={`p-3 rounded-xl text-sm ${
                        habit.completed
                          ? "bg-green-100 text-green-700"
                          : "bg-orange-100 text-orange-700"
                      }`}
                    >
                      {habit.name}
                    </div>
                  ))
                ) : (
                  <p className="text-gray-400 text-sm">
                    No habits yet
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Calendar