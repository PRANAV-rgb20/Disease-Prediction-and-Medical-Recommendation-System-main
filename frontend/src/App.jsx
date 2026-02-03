import { useState } from 'react'
import './App.css'

function App() {
    const [symptoms, setSymptoms] = useState('')
    const [result, setResult] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError(null)
        setResult(null)

        try {
            const response = await fetch('http://127.0.0.1:5000/predict', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ symptoms }),
            })

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.error || 'Something went wrong')
            }

            setResult(data)
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    const handleReset = () => {
        setSymptoms('')
        setResult(null)
        setError(null)
    }

    return (
        <div className="app-container">
            <nav className="navbar">
                <div className="logo">
                    <span className="logo-icon">🩺</span>
                    <h1>Health Care Center</h1>
                </div>
                <button onClick={handleReset} className="reset-btn">Reset</button>
            </nav>

            <main className="main-content">
                <div className="glass-card hero-section">
                    <h2>Disease Prediction & Medical Recommendation</h2>
                    <p className="subtitle">AI-Powered Health Assistant</p>

                    <form onSubmit={handleSubmit} className="symptom-form">
                        <div className="input-group">
                            <input
                                type="text"
                                value={symptoms}
                                onChange={(e) => setSymptoms(e.target.value)}
                                placeholder="Enter symptoms (e.g., headache, fever, cough)..."
                                required
                            />
                            <button type="submit" disabled={loading} className="predict-btn">
                                {loading ? 'Analyzing...' : 'Predict'}
                            </button>
                        </div>
                        {error && <div className="error-message">{error}</div>}
                    </form>
                </div>

                {result && (
                    <div className="results-container">
                        <div className="glass-card disease-card fade-in">
                            <h3>Predicted Disease</h3>
                            <div className="disease-name">{result.predicted_disease}</div>
                            <p className="disease-desc">{result.description}</p>
                        </div>

                        <div className="info-grid">
                            <div className="glass-card info-card fade-in delay-1">
                                <h4>💊 Medications</h4>
                                <ul>
                                    {result.medications.map((med, idx) => (
                                        <li key={idx}>{med}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="glass-card info-card fade-in delay-2">
                                <h4>⚠️ Precautions</h4>
                                <ul>
                                    {result.precautions.map((item, idx) => (
                                        <li key={idx}>{item}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="glass-card info-card fade-in delay-3">
                                <h4>🍎 Diet</h4>
                                <ul>
                                    {result.diet.map((item, idx) => (
                                        <li key={idx}>{item}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="glass-card info-card fade-in delay-4">
                                <h4>🏋️ Workout</h4>
                                <ul>
                                    {result.workout.map((item, idx) => (
                                        <li key={idx}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                )}
            </main>

            <footer className="footer">
                <p>Machine Learning Project By: Tanmay Pramanick, Kunal Rajput, Soham Sonar</p>
            </footer>
        </div>
    )
}

export default App
