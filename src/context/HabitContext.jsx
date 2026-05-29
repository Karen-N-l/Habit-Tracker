import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react"

const HabitContext = createContext()

export const HabitProvider = ({ children }) => {
  const [habits, setHabits] = useState(() => {
    const savedHabits =
      localStorage.getItem("habits")

    return savedHabits
      ? JSON.parse(savedHabits)
      : [
          {
            id: 1,
            name: "Read a Book",
            category: "Study",
            completed: true,
          },
          {
            id: 2,
            name: "Workout",
            category: "Fitness",
            completed: false,
          },
        ]
  })

  const [filter, setFilter] = useState("All")

  useEffect(() => {
    localStorage.setItem(
      "habits",
      JSON.stringify(habits)
    )
  }, [habits])

  const addHabit = (habitName, category) => {
    const newHabit = {
      id: Date.now(),
      name: habitName,
      category,
      completed: false,
    }

    setHabits([...habits, newHabit])
  }

  const toggleHabit = (id) => {
    setHabits(
      habits.map((habit) =>
        habit.id === id
          ? {
              ...habit,
              completed: !habit.completed,
            }
          : habit
      )
    )
  }

  const deleteHabit = (id) => {
    setHabits(
      habits.filter((habit) => habit.id !== id)
    )
  }

  const filteredHabits = habits.filter((habit) => {
    if (filter === "Completed") {
      return habit.completed
    }

    if (filter === "Pending") {
      return !habit.completed
    }

    return true
  })

  return (
    <HabitContext.Provider
      value={{
        habits,
        filteredHabits,
        addHabit,
        toggleHabit,
        deleteHabit,
        filter,
        setFilter,
      }}
    >
      {children}
    </HabitContext.Provider>
  )
}

export const useHabits = () =>
  useContext(HabitContext)