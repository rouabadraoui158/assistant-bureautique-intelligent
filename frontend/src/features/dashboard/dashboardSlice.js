import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  darkMode: false,
  widgets: [
    { id: 1, title: 'Emails prioritaires', value: 5 },
    { id: 2, title: 'Tâches en retard', value: 2 },
    { id: 3, title: 'Réunions aujourd’hui', value: 3 },
  ],
}

export const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode
    },
    updateWidgetValue: (state, action) => {
      const { id, value } = action.payload
      const widget = state.widgets.find(w => w.id === id)
      if(widget) widget.value = value
    },
  },
})

export const { toggleDarkMode, updateWidgetValue } = dashboardSlice.actions
export default dashboardSlice.reducer
