import { useState, useEffect, useReducer, useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import IssueCard from './IssueCard'
import FilterControls from './FilterControls'

const initialState = {
  status: 'open',
  label: ''
}

function filterReducer(state, action) {
  switch (action.type) {
    case 'SET_STATUS':
      return {
        ...state,
        status: action.payload
      }
    case 'SET_LABEL':
      return {
        ...state,
        label: action.payload
      }
    case 'RESET_FILTERS':
      return initialState
    default:
      return state
  }
}

function IssuesPage() {
  const { owner, repoName } = useParams()
  const navigate = useNavigate()
  
  const [issues, setIssues] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  
  const [filters, dispatch] = useReducer(filterReducer, initialState)
  
  const [apiStatus, setApiStatus] = useState('open')

  const fetchIssues = async (status = 'open') => {
    try {
      setLoading(true)
      setError(null)
      
      const url = `https://api.github.com/repos/${owner}/${repoName}/issues`
      const params = status === 'all' ? {} : { state: status }
      
      const response = await axios.get(url, { params })
      setIssues(response.data)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch issues')
      setIssues([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (owner && repoName) {
      fetchIssues(apiStatus)
    }
  }, [owner, repoName, apiStatus])

  const handleStatusChange = (newStatus) => {
    setApiStatus(newStatus)
  }

  const handleLabelChange = (newLabel) => {
  }

  const filteredIssues = useMemo(() => {
    if (!filters.label.trim()) {
      return issues
    }
    
    return issues.filter(issue => 
      issue.labels.some(label => 
        label.name.toLowerCase().includes(filters.label.toLowerCase())
      )
    )
  }, [issues, filters.label])

  // Navigate back to homepage
  const handleBackToHome = () => {
    navigate('/')
  }

  if (loading) {
    return (
      <div className="issues-page">
        <div className="page-header">
          <button onClick={handleBackToHome} className="back-button">
            ← Back to Search
          </button>
          <h2>{owner}/{repoName} - Issues</h2>
        </div>
        <div className="loading">
          <p>Loading issues...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="issues-page">
        <div className="page-header">
          <button onClick={handleBackToHome} className="back-button">
            ← Back to Search
          </button>
          <h2>{owner}/{repoName} - Issues</h2>
        </div>
        <div className="error">
          <p>Error: {error}</p>
          <button onClick={() => fetchIssues(apiStatus)} className="retry-button">
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="issues-page">
      <div className="page-header">
        <button onClick={handleBackToHome} className="back-button">
          ← Back to Search
        </button>
        <h2>{owner}/{repoName} - Issues</h2>
        <p className="issues-count">
          Showing {filteredIssues.length} of {issues.length} issues
        </p>
      </div>

      <div className="issues-content">
        <div className="filters-section">
          <FilterControls
            filters={filters}
            dispatch={dispatch}
            onStatusChange={handleStatusChange}
            onLabelChange={handleLabelChange}
          />
        </div>

        <div className="issues-list">
          {filteredIssues.length === 0 ? (
            <div className="no-issues">
              <p>
                {issues.length === 0 
                  ? 'No issues found for this repository.' 
                  : 'No issues match the current filters.'
                }
              </p>
            </div>
          ) : (
            filteredIssues.map((issue) => (
              <IssueCard key={issue.id} issue={issue} />
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default IssuesPage
