import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  data: [], // Exemple: tableaux de données pour graphiques
}

const dataAnalyticsSlice = createSlice({
  name: 'dataAnalytics',
  initialState,
  reducers: {
    setData: (state, action) => {
      state.data = action.payload
    },
  },
})

export const { setData } = dataAnalyticsSlice.actions
export default dataAnalyticsSlice.reducer
