import { useReducer } from 'react'

// Initial state for the filter reducer
const initialState = {
  status: 'open',
  label: ''
}

// Reducer function to manage filter state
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

function FilterControls({ filters, dispatch, onStatusChange, onLabelChange }) {
  const handleStatusChange = (e) => {
    const newStatus = e.target.value
    dispatch({ type: 'SET_STATUS', payload: newStatus })
    onStatusChange(newStatus)
  }

  const handleLabelChange = (e) => {
    const newLabel = e.target.value
    dispatch({ type: 'SET_LABEL', payload: newLabel })
    onLabelChange(newLabel)
  }

  const handleReset = () => {
    dispatch({ type: 'RESET_FILTERS' })
    onStatusChange(initialState.status)
    onLabelChange(initialState.label)
  }

  return (
    <div className="filter-controls">
      <h3>Filter Issues</h3>
      
      <div className="filter-group">
        <label htmlFor="status-filter">Status:</label>
        <select
          id="status-filter"
          value={filters.status}
          onChange={handleStatusChange}
          className="filter-select"
        >
          <option value="open">Open</option>
          <option value="closed">Closed</option>
          <option value="all">All</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="label-filter">Filter by Label:</label>
        <input
          id="label-filter"
          type="text"
          value={filters.label}
          onChange={handleLabelChange}
          placeholder="e.g., bug, enhancement, help wanted"
          className="filter-input"
        />
      </div>

      <button 
        onClick={handleReset}
        className="reset-button"
        type="button"
      >
        Reset Filters
      </button>
    </div>
  )
}

export default FilterControls
