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

function isAccount(account) {
  return (
    account !== null &&
    typeof account === "object" &&
    typeof account.name === "string" &&
    typeof account.email === "string" &&
    typeof account.password === "string"
  );
}

function loadUserState(catalogCourses) {
  try {
    const savedAccounts = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
    const accounts = savedAccounts ? JSON.parse(savedAccounts) : [];
    if (!Array.isArray(accounts)) {
      throw new TypeError("Saved CourseHub accounts must be a list.");
    }

    const users = accounts.filter(isAccount);
    const savedEmail = localStorage.getItem(SESSION_STORAGE_KEY);
    const account = users.find((item) => item.email === savedEmail);
    const savedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);
    const savedEnrolled = localStorage.getItem(ENROLLED_STORAGE_KEY);
    const wishlistData = savedWishlist ? JSON.parse(savedWishlist) : [];
    const enrolledData = savedEnrolled ? JSON.parse(savedEnrolled) : [];
    const validCourseIds = new Set(catalogCourses.map((course) => course.id));
    const storedWishlistByUser =
      wishlistData && typeof wishlistData === "object" && !Array.isArray(wishlistData)
        ? wishlistData
        : { guest: Array.isArray(wishlistData) ? wishlistData : [] };
    const storedEnrolledByUser =
      enrolledData && typeof enrolledData === "object" && !Array.isArray(enrolledData)
        ? enrolledData
        : { guest: Array.isArray(enrolledData) ? enrolledData : [] };

    return {
      users,
      currentUser: account ? { name: account.name, email: account.email, role: account.role || "user" } : null,
      wishlistByUser: Object.fromEntries(
        Object.entries(storedWishlistByUser)
          .filter(([, ids]) => Array.isArray(ids))
          .map(([key, ids]) => [
            key,
            [...new Set(ids.filter((id) => validCourseIds.has(id)))],
          ]),
      ),
      enrolledByUser: Object.fromEntries(
        Object.entries(storedEnrolledByUser)
          .filter(([, items]) => Array.isArray(items))
          .map(([key, items]) => [
            key,
            items
              .map((item) =>
                catalogCourses.find((course) => course.id === (item?.id ?? item)),
              )
              .filter(Boolean),
          ]),
      ),
    };
  } catch (error) {
    console.error("Could not read saved CourseHub account data.", error);
    return {
      users: [],
      currentUser: null,
      wishlistByUser: {},
      enrolledByUser: {},
    };
  }
}

function loadCatalog() {
  try {
    const savedCatalog = localStorage.getItem(CATALOG_STORAGE_KEY);
    if (!savedCatalog) return courses;
    const parsedCatalog = JSON.parse(savedCatalog);
    if (!Array.isArray(parsedCatalog)) {
      throw new TypeError("Saved CourseHub catalog must be a list.");
    }
    return parsedCatalog.filter(
      (course) =>
        course &&
        Number.isSafeInteger(course.id) &&
        typeof course.title === "string" &&
        typeof course.instructor === "string" &&
        Number.isFinite(course.price),
    );
  } catch (error) {
    console.error("Could not read the CourseHub catalog.", error);
    return courses;
  }
}

const initialCourses = loadCatalog();

const store = configureStore({
  reducer: {
    user: userReducer,
    theme: themeReducer,
    courses: coursesReducer,
  },
  preloadedState: {
    user: loadUserState(initialCourses),
    courses: initialCourses,
  },
});

let currentTheme = store.getState().theme.mode;
document.documentElement.dataset.theme = currentTheme;

store.subscribe(() => {
  const state = store.getState();
  const { users, currentUser } = state.user;

  try {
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
  } catch (error) {
    console.error("Could not save CourseHub application state.", error);
  }

  if (state.theme.mode !== currentTheme) {
    currentTheme = state.theme.mode;
    document.documentElement.dataset.theme = currentTheme;
  }
});

export default store;
