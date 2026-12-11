import { createSlice } from "@reduxjs/toolkit";
import starterCourses from "../data/courses.js";

const coursesSlice = createSlice({
  name: "courses",
  initialState: starterCourses,
  reducers: {
    courseAdded(state, action) {
      state.push({ ...action.payload, id: Math.max(Date.now(), ...state.map((course) => course.id + 1)) });
    },
    courseUpdated(state, action) {
      const index = state.findIndex((course) => course.id === action.payload.id);
      if (index !== -1) state[index] = action.payload;
    },
    courseDeleted(state, action) {
      return state.filter((course) => course.id !== action.payload);
    },
  },
});

export const { courseAdded, courseUpdated, courseDeleted } = coursesSlice.actions;
export default coursesSlice.reducer;
