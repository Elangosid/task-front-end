import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import {post} from "../utils/HttpService";
import URLs from "../utils/URLs";
import type { AuthResponse, AuthState, User } from "../types/authSlice";
import Cookies from 'js-cookie'
import { Access_Token_Field } from "../utils/common";


export const signupUser = createAsyncThunk<AuthResponse, Partial<User>, { rejectValue: string }>(
  "auth/signupUser",
  async (userData, { rejectWithValue }) => {
    try {
      const result = await post(URLs.sign_up, userData);
      if (!result?.response) throw new Error("Signup failed");
      return result.response as AuthResponse;
    } catch (err: any) {
      return rejectWithValue(err.message || "Signup failed");
    }
  }
);

export const loginUser = createAsyncThunk<AuthResponse, { email: string; password: string }, { rejectValue: string }>(
  "auth/loginUser",
  async (credentials, { rejectWithValue }) => {
    try {
      const result = await post(URLs.sign_in, credentials);
      if (!result?.response) throw new Error("Login failed");
      return result.response as AuthResponse;
    } catch (err: any) {
      return rejectWithValue(err.message || "Login failed");
    }
  }
);



const initialState: AuthState = {
  user: null,
  token: null,
  role: null,
  status: "idle",
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.role = null;
      state.status = "idle";
      state.error = null;
      Cookies.remove(Access_Token_Field)
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(signupUser.fulfilled, (state, action: PayloadAction<AuthResponse>) => {
        state.status = "succeeded";
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.role = action.payload.role;
        Cookies.set(Access_Token_Field, action.payload.token)
      })
      .addCase(loginUser.fulfilled, (state, action: PayloadAction<AuthResponse>) => {
        state.status = "succeeded";
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.role = action.payload.role;
        Cookies.set(Access_Token_Field, action.payload.token)
      })
      .addMatcher(
        (action) =>
          action.type.endsWith("/pending") || action.type.endsWith("/rejected"),
        (state, action: any) => {
          if (action.type.endsWith("/pending")) {
            state.status = "loading";
            state.error = null;
          } else {
            state.status = "failed";
            state.error = action.payload;
          }
        }
      );
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
