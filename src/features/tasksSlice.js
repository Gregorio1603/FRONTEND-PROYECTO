import { createSlice } from '@reduxjs/toolkit';

const tasksSlice = createSlice({
  name: 'tasks',
  initialState: { items: [] },
  reducers: {
    setTasks: (state, action) => {
      state.items = action.payload;
    },
    addTask: (state, action) => {
      state.items.push(action.payload);
    },
    removeTask: (state, action) => {
      state.items = state.items.filter(item => (item._id || item.id) !== action.payload);
    },
  },
});

export const { setTasks, addTask, removeTask } = tasksSlice.actions; // <-- CORREGIDO AQUÍ (.actions)
export default tasksSlice.reducer;