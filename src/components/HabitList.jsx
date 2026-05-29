import HabitItem from "./HabitItem"

function HabitList({
  habits,
  toggleHabit,
  deleteHabit,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 mt-8">
      <h2 className="text-xl font-bold text-gray-800 mb-6">
        Today's Habits
      </h2>

      <div className="space-y-4">
        {habits.map((habit) => (
          <HabitItem
            key={habit.id}
            habit={habit}
            toggleHabit={toggleHabit}
            deleteHabit={deleteHabit}
          />
        ))}
      </div>
    </div>
  )
}

export default HabitList