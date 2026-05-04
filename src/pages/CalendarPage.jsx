import Calendar from "react-calendar"
import "react-calendar/dist/Calendar.css"
import { useState } from "react"

function CalendarPage() {
  const [date, setDate] = useState(new Date())

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Calendar Planner</h1>

      <Calendar
        onChange={setDate}
        value={date}
        className="rounded-lg"
      />

      <p className="mt-4">
        Selected Date: {date.toDateString()}
      </p>
    </div>
  )
}

export default CalendarPage