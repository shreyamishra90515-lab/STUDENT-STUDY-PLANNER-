import { useState, useEffect } from "react"

function StudySessions() {
  const [time, setTime] = useState(1500) // 25 min
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    let timer
    if (isRunning && time > 0) {
      timer = setInterval(() => {
        setTime((prev) => prev - 1)
      }, 1000)
    }
    return () => clearInterval(timer)
  }, [isRunning, time])

  const formatTime = () => {
    const min = Math.floor(time / 60)
    const sec = time % 60
    return `${min}:${sec < 10 ? "0" : ""}${sec}`
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Pomodoro Timer</h1>

      <div className="text-5xl font-bold mb-6">
        {formatTime()}
      </div>

      <div className="space-x-4">
        <button
          onClick={() => setIsRunning(true)}
          className="bg-green-500 px-4 py-2 rounded"
        >
          Start
        </button>

        <button
          onClick={() => setIsRunning(false)}
          className="bg-yellow-500 px-4 py-2 rounded"
        >
          Pause
        </button>

        <button
          onClick={() => {
            setTime(1500)
            setIsRunning(false)
          }}
          className="bg-red-500 px-4 py-2 rounded"
        >
          Reset
        </button>
      </div>
    </div>
  )
}

export default StudySessions