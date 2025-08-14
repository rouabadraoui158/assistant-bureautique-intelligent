import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toggleDarkMode } from '../features/dashboard/dashboardSlice'

export default function ThemeToggle() {
  const dispatch = useDispatch()
  const darkMode = useSelector(state => state.dashboard.darkMode)

  return (
    <button
      onClick={() => dispatch(toggleDarkMode())}
      className="px-4 py-2 rounded bg-primaryBlue text-white hover:bg-blue-700 transition"
      aria-label="Toggle dark mode"
    >
      {darkMode ? 'Light Mode' : 'Dark Mode'}
    </button>
  )
}
