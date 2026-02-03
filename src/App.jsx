import { useState } from 'react'
import WorkoutForm from './WorkoutForm'
import BurnSummary from './BurnSummary'
import './App.css'

function App() {
  const [workoutData, setWorkoutData] = useState({
    exerciseName: '',
    duration: '',
    caloriesPerMinute: ''
  })

  const handleDataChange = (data) => {
    setWorkoutData(data)
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Workout Tracker</h1>
        <p>Enter workout details to calculate calories burned</p>
      </header>
      
      <div className="main-content">
        <WorkoutForm onDataChange={handleDataChange} />
        <BurnSummary workoutData={workoutData} />
      </div>
    </div>
  )
}

export default App
