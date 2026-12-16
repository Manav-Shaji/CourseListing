import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./themeSlice.js";
import userReducer from "./userSlice.js";
import courses from "../data/courses.js";
import coursesReducer from "./coursesSlice.js";

const ACCOUNTS_STORAGE_KEY = "coursehub-accounts";
const SESSION_STORAGE_KEY = "coursehub-user";
const WISHLIST_STORAGE_KEY = "coursehub-wishlist";
const ENROLLED_STORAGE_KEY = "coursehub-enrolled";
const CATALOG_STORAGE_KEY = "coursehub-catalog";

export function loadFromStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}
const users = loadFromStorage(ACCOUNTS_STORAGE_KEY, []);
const savedEmail = localStorage.getItem(SESSION_STORAGE_KEY);
const account = users.find((user) => user.email === savedEmail);
const initialCourses = loadFromStorage(CATALOG_STORAGE_KEY, courses);
const savedWishlist = loadFromStorage(WISHLIST_STORAGE_KEY, []);
const savedEnrollments = loadFromStorage(ENROLLED_STORAGE_KEY, []);
let wishlistByUser = savedWishlist;
if (Array.isArray(savedWishlist)) {
  wishlistByUser = { guest: savedWishlist };
}
let enrolledByUser = savedEnrollments;
if (Array.isArray(savedEnrollments)) {
  enrolledByUser = { guest: savedEnrollments };
}
for (const userKey in enrolledByUser) {
  const enrollments = enrolledByUser[userKey];
  const updatedEnrollments = [];
  for (const enrollment of enrollments) {
    const enrollmentId = enrollment?.id ?? enrollment;
    let matchingCourse = null;
    for (const course of initialCourses) {
      if (course.id === enrollmentId) {
        matchingCourse = course;
      }
    }
    updatedEnrollments.push(matchingCourse || enrollment);
  }
  enrolledByUser[userKey] = updatedEnrollments;
}
let currentUser = null;
if (account) {
  currentUser = { name: account.name, email: account.email, role: account.role || "user" };
}
const store = configureStore({
  reducer: { user: userReducer, theme: themeReducer, courses: coursesReducer },
  preloadedState: {
    user: { users, currentUser, wishlistByUser, enrolledByUser },
    courses: initialCourses,
  },
});
let currentTheme = store.getState().theme.mode;
document.documentElement.dataset.theme = currentTheme;
store.subscribe(() => {
  const state = store.getState();
  const { users, currentUser } = state.user;
  localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(users));
  localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(state.user.wishlistByUser));
  localStorage.setItem(ENROLLED_STORAGE_KEY, JSON.stringify(state.user.enrolledByUser));
  if (currentUser) {
    localStorage.setItem(SESSION_STORAGE_KEY, currentUser.email);
  } else {
    localStorage.removeItem(SESSION_STORAGE_KEY);
  }
  localStorage.setItem("coursehub-theme", state.theme.mode);
  localStorage.setItem(CATALOG_STORAGE_KEY, JSON.stringify(state.courses));

  if (state.theme.mode !== currentTheme) {
    currentTheme = state.theme.mode;
    document.documentElement.dataset.theme = currentTheme;
  }
});

export default store;
