import Sidebar from "../components/Sidebar"
import Header from "../components/Header"
import StatsCard from "../components/StatsCard"

import {
  FiTarget,
  FiCheckCircle,
  FiTrendingUp,
  FiAward,
} from "react-icons/fi"

import { useHabits } from "../context/HabitContext"

function Dashboard() {
  const { habits } = useHabits()

  const completedHabits = habits.filter(
    (habit) => habit.completed
  ).length

  const successRate =
    habits.length === 0
      ? 0
      : Math.round(
          (completedHabits / habits.length) * 100
        )

  return (
    <div className="flex min-h-screen bg-gray-100 overflow-hidden">
      <Sidebar />

      <main className="flex-1 w-full p-4 pt-24 md:pt-8 sm:p-6 md:p-8 overflow-y-auto">
        <Header />

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">
          <StatsCard
            title="Total Habits"
            value={habits.length}
            subtitle="Keep going!"
            icon={<FiTarget />}
            color="bg-purple-100 text-purple-600"
          />

          <StatsCard
            title="Completed"
            value={completedHabits}
            subtitle="Great job!"
            icon={<FiCheckCircle />}
            color="bg-green-100 text-green-600"
          />

          <StatsCard
            title="Current Streak"
            value="12"
            subtitle="You're on fire!"
            icon={<FiTrendingUp />}
            color="bg-orange-100 text-orange-600"
          />

          <StatsCard
            title="Success Rate"
            value={`${successRate}%`}
            subtitle="Amazing!"
            icon={<FiAward />}
            color="bg-blue-100 text-blue-600"
          />
        </div>
      </main>
    </div>
  )
}

export default Dashboard