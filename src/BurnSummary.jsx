function BurnSummary({ workoutData }) {
  const duration = parseFloat(workoutData.duration) || 0
  const caloriesPerMinute = parseFloat(workoutData.caloriesPerMinute) || 0
  const totalBurn = duration * caloriesPerMinute

  return (
    <div className="summary-container">
      <h2>🔥 Workout Summary</h2>
      <p className="summary-subtitle">Calories burned details</p>

      {workoutData.exerciseName && (
        <div className="workout-card">
          <span className="exercise-icon">🏃</span>
          <p className="exercise-name">{workoutData.exerciseName}</p>
          <p className="exercise-duration">{duration} × {caloriesPerMinute}</p>
        </div>
      )}

      <div className="total-burn-card">
        <p className="burn-label">Total Burn:</p>
        <p className="burn-value">{totalBurn.toFixed(2)} cal</p>
      </div>
    </div>
  )
}

export default BurnSummary
