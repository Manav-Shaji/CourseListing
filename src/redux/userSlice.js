import { createSlice } from "@reduxjs/toolkit";

export const DEMO_ADMIN_EMAIL = "admin@coursehub.demo";

function getUserKey(state) {
  return state.currentUser?.email || "guest";
}

const userSlice = createSlice({
  name: "user",
  initialState: {
    users: [],
    currentUser: null,
    wishlistByUser: {},
    enrolledByUser: {},
  },
  reducers: {
    userRegister(state, action) {
      state.users.push({
        ...action.payload,
        role: action.payload.email === DEMO_ADMIN_EMAIL ? "admin" : "user",
      });
    },
    userLogin(state, action) {
      state.currentUser = action.payload;
    },
    userLogout(state) {
      state.currentUser = null;
    },
    courseWishlistToggled(state, action) {
      const key = getUserKey(state);
      const wishlist = state.wishlistByUser[key] || [];
      state.wishlistByUser[key] = wishlist.includes(action.payload)
        ? wishlist.filter((id) => id !== action.payload)
        : [...wishlist, action.payload];
    },
    coursesEnrolled(state, action) {
      const key = getUserKey(state);
      const enrolled = state.enrolledByUser[key] || [];
      const nextEnrollments = [...enrolled];
      for (const course of action.payload) {
        const alreadyEnrolled = nextEnrollments.some((item) => item.id === course.id);
        if (!alreadyEnrolled) {
          nextEnrollments.push(course);
        }
      }
      state.enrolledByUser[key] = nextEnrollments;
    },
  },
});

export const {
  userRegister,
  userLogin,
  userLogout,
  courseWishlistToggled,
  coursesEnrolled,
} = userSlice.actions;
export default userSlice.reducer;
