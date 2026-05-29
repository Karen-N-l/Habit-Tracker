function StatsCard({
  title,
  value,
  subtitle,
  icon,
  color,
}) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition">
      <div
        className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-4 ${color}`}
      >
        {icon}
      </div>

      <h2 className="text-gray-500 text-sm">
        {title}
      </h2>

      <h1 className="text-3xl font-bold text-gray-800 mt-1">
        {value}
      </h1>

      <p className="text-purple-600 mt-2 text-sm">
        {subtitle}
      </p>
    </div>
  )
}

export default StatsCard