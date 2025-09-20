import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Homepage() {
  const [repoInput, setRepoInput] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Validate input format (owner/repo)
    if (!repoInput.includes('/') || repoInput.split('/').length !== 2) {
      alert('Please enter repository in format: owner/repo (e.g., facebook/react)')
      return
    }

    const [owner, repoName] = repoInput.split('/')
    navigate(`/repo/${owner}/${repoName}`)
  }

  return (
    <div className="homepage">
      <div className="homepage-content">
        <h2>Search GitHub Repository Issues</h2>
        <p>Enter a repository name in the format <code>owner/repo</code> to view its issues</p>
        
        <form onSubmit={handleSubmit} className="search-form">
          <div className="input-group">
            <input
              type="text"
              value={repoInput}
              onChange={(e) => setRepoInput(e.target.value)}
              placeholder="e.g., facebook/react"
              className="repo-input"
              required
            />
            <button type="submit" className="search-button">
              View Issues
            </button>
          </div>
        </form>

        <div className="examples">
          <h3>Try these examples:</h3>
          <ul>
            <li>
              <button 
                onClick={() => setRepoInput('facebook/react')}
                className="example-button"
              >
                facebook/react
              </button>
            </li>
            <li>
              <button 
                onClick={() => setRepoInput('microsoft/vscode')}
                className="example-button"
              >
                microsoft/vscode
              </button>
            </li>
            <li>
              <button 
                onClick={() => setRepoInput('BasavarajuVB/Telegram-Mini-App')}
                className="example-button"
              >
                BasavarajuVB/Telegram-Mini-App
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Homepage
