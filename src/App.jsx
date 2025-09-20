import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Homepage from './components/Homepage'
import IssuesPage from './components/IssuesPage'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <header className="app-header">
          <h1>GitHub Issue Tracker</h1>
        </header>
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/repo/:owner/:repoName" element={<IssuesPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
