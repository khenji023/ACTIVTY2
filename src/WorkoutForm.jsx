import { useState } from 'react'

function WorkoutForm({ onDataChange }) {
  const [exerciseName, setExerciseName] = useState('')
  const [duration, setDuration] = useState('')
  const [caloriesPerMinute, setCaloriesPerMinute] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    
    if (name === 'exerciseName') {
      setExerciseName(value)
      onDataChange({ exerciseName: value, duration, caloriesPerMinute })
    } else if (name === 'duration') {
      setDuration(value)
      onDataChange({ exerciseName, duration: value, caloriesPerMinute })
    } else if (name === 'caloriesPerMinute') {
      setCaloriesPerMinute(value)
      onDataChange({ exerciseName, duration, caloriesPerMinute: value })
    }
  }

  const handleClearLog = () => {
    setExerciseName('')
    setDuration('')
    setCaloriesPerMinute('')
    onDataChange({ exerciseName: '', duration: '', caloriesPerMinute: '' })
  }

  return (
    <div className="form-container">
      <h2>⏱️ Workout Details</h2>
      
      <div className="form-group">
        <label> Exercise Name</label>
        <input
          type="text"
          name="exerciseName"
          placeholder="e.g., Running, Cycling"
          value={exerciseName}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label> ⏱ Duration (Min)</label>
        <input
          type="number"
          name="duration"
          placeholder="Enter duration in minutes"
          value={duration}
          onChange={handleChange}
          min="0"
        />
      </div>

      <div className="form-group">
        <label> Calories Per Minute</label>
        <input
          type="number"
          name="caloriesPerMinute"
          placeholder="Enter calories per minute"
          value={caloriesPerMinute}
          onChange={handleChange}
          min="0"
        />
      </div>

      <button className="clear-btn" onClick={handleClearLog}>
        Clear Log
      </button>
    </div>
  )
}

export default WorkoutForm
