import Sidebar from "../components/Sidebar"

import { useHabits } from "../context/HabitContext"

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
} from "recharts"

function Statistics() {
  const { habits } = useHabits()

  const completed = habits.filter(
    (habit) => habit.completed
  ).length

  const pending = habits.length - completed

  const pieData = [
    {
      name: "Completed",
      value: completed,
    },
    {
      name: "Pending",
      value: pending,
    },
  ]

  const categoryData = [
    {
      category: "Health",
      total: habits.filter(
        (habit) => habit.category === "Health"
      ).length,
    },
    {
      category: "Fitness",
      total: habits.filter(
        (habit) => habit.category === "Fitness"
      ).length,
    },
    {
      category: "Study",
      total: habits.filter(
        (habit) => habit.category === "Study"
      ).length,
    },
    {
      category: "Work",
      total: habits.filter(
        (habit) => habit.category === "Work"
      ).length,
    },
    {
      category: "Personal",
      total: habits.filter(
        (habit) => habit.category === "Personal"
      ).length,
    },
  ]

  const COLORS = [
    "#8b5cf6",
    "#f97316",
  ]

  return (
    <div className="flex min-h-screen bg-gray-100 overflow-hidden">
      <Sidebar />

      <main className="flex-1 w-full p-4 pt-24 md:pt-8 sm:p-6 md:p-8 overflow-y-auto">
        <h1 className="text-4xl font-bold text-gray-800">
          Statistics
        </h1>

        <p className="text-gray-500 mt-2">
          Track your habit performance.
        </p>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mt-10">
          <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
            <h2 className="text-xl font-bold mb-6">
              Habit Completion
            </h2>

            <div className="h-72 sm:h-80">
              <ResponsiveContainer
                width="100%"
                height="100%"
              >
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    outerRadius={100}
                    label
                  >
                    {pieData.map((entry, index) => (
                      <Cell
                        key={index}
                        fill={COLORS[index]}
                      />
                    ))}
                  </Pie>

                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
            <h2 className="text-xl font-bold mb-6">
              Categories
            </h2>

            <div className="h-72 sm:h-80">
              <ResponsiveContainer
                width="100%"
                height="100%"
              >
                <BarChart data={categoryData}>
                  <XAxis dataKey="category" />

                  <YAxis />

                  <Tooltip />

                  <Bar
                    dataKey="total"
                    fill="#8b5cf6"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Statistics