import { createSlice } from '@reduxjs/toolkit';

const goalsSlice = createSlice({
  name: 'goals',
  initialState: { items: [] },
  reducers: {
    setGoals: (state, action) => {
      state.items = action.payload;
    },
    addGoal: (state, action) => {
      state.items.push(action.payload);
    },
    removeGoal: (state, action) => {
      state.items = state.items.filter(item => (item._id || item.id) !== action.payload);
    },
  },
});

export const { setGoals, addGoal, removeGoal } = goalsSlice.actions; 
export default goalsSlice.reducer;