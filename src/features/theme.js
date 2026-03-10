import { createSlice } from '@reduxjs/toolkit'

export const theme = createSlice({
  name: 'theme',
  initialState: {
    value: 'light'
  },
  reducers: {
    darktheme: (state) => {
      state.value = 'dark'
    },
    lighttheme: (state) => {
      state.value = 'light'
    }
  }
})

export const { darktheme, lighttheme } = theme.actions

export default theme.reducer