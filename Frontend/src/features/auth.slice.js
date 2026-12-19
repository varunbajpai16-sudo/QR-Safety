
import { createSlice } from "@reduxjs/toolkit";

// Restore user from localStorage
const getStoredUser = () => {
  try {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  } catch (error) {
    console.error("Failed to restore user:", error);
    localStorage.removeItem("user");
    return null;
  }
};

const initialUser = getStoredUser();

const initialState = {
  user: initialUser,
  isAuthenticated: !!initialUser,
  isLoading: false,
  error: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,

  reducers: {
    // Set authenticated user
    setUser: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      state.error = null;

      localStorage.setItem("user", JSON.stringify(action.payload));
    },

    // Update user details
    updateUser: (state, action) => {
      if (state.user) {
        state.user = {
          ...state.user,
          ...action.payload,
        };

        localStorage.setItem("user", JSON.stringify(state.user));
      }
    },

    // Logout user
    clearUser: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;

      localStorage.removeItem("user");
    },

    // Loading state
    setUserLoading: (state, action) => {
      state.isLoading = action.payload;
    },

    // Error handling
    setUserError: (state, action) => {
      state.error = action.payload;
      state.isLoading = false;
    },
  },
});

export const {
  setUser,
  updateUser,
  clearUser,
  setUserLoading,
  setUserError,
} = userSlice.actions;

export default userSlice.reducer;
