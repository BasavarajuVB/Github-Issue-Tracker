import { memo } from 'react'

// Using React.memo to prevent unnecessary re-renders when filter criteria change
// but the issue data itself hasn't changed. This is especially important when
// we have many issues and are filtering them - we don't want to re-render
// all issue cards when only the filter state changes.
const IssueCard = memo(function IssueCard({ issue }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const getStateColor = (state) => {
    return state === 'open' ? '#28a745' : '#6c757d'
  }

  return (
    <div className="issue-card">
      <div className="issue-header">
        <div className="issue-title-section">
          <h3 className="issue-title">
            <a 
              href={issue.html_url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="issue-link"
            >
              {issue.title}
            </a>
          </h3>
          <div className="issue-meta">
            <span className="issue-number">#{issue.number}</span>
            <span 
              className="issue-state"
              style={{ color: getStateColor(issue.state) }}
            >
              {issue.state}
            </span>
          </div>
        </div>
      </div>

      <div className="issue-body">
        {issue.body && (
          <p className="issue-description">
            {issue.body.length > 200 
              ? `${issue.body.substring(0, 200)}...` 
              : issue.body
            }
          </p>
        )}
      </div>

      <div className="issue-footer">
        <div className="issue-author">
          <span className="author-label">Author:</span>
          <span className="author-name">{issue.user.login}</span>
        </div>
        
        <div className="issue-date">
          Created: {formatDate(issue.created_at)}
        </div>
      </div>

      {issue.labels && issue.labels.length > 0 && (
        <div className="issue-labels">
          {issue.labels.map((label) => (
            <span 
              key={label.id} 
              className="label"
              style={{ 
                backgroundColor: `#${label.color}`,
                color: getContrastColor(label.color)
              }}
            >
              {label.name}
            </span>
          ))}
        </div>
      )}
    </div>
  )
})

// Helper function to determine text color based on background color
function getContrastColor(hexColor) {
  // Remove # if present
  const hex = hexColor.replace('#', '')
  
  // Convert to RGB
  const r = parseInt(hex.substr(0, 2), 16)
  const g = parseInt(hex.substr(2, 2), 16)
  const b = parseInt(hex.substr(4, 2), 16)
  
  // Calculate luminance
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  
  // Return black for light backgrounds, white for dark backgrounds
  return luminance > 0.5 ? '#000000' : '#ffffff'
}

export default IssueCard
