
import { createSlice } from "@reduxjs/toolkit";

const employeeSlice = createSlice({
  name: "employees",
  initialState: {
    list: [], // all employees stored here
  },
  reducers: {
    addEmployee: (state, action) => {
      state.list.push(action.payload);
    },
    deleteEmployee: (state, action) => {
      state.list = state.list.filter(
        (employee) => employee.employeeId !== action.payload
      );
    },
  },
});

export const { addEmployee, deleteEmployee } = employeeSlice.actions;
export default employeeSlice.reducer;
