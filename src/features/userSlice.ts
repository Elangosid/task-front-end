import { createSlice, createAsyncThunk,  } from "@reduxjs/toolkit";
import type {PayloadAction} from "@reduxjs/toolkit"
import { get } from "../utils/HttpService"; 
import URLs from "../utils/URLs";
import Cookies from "js-cookie";
import { Access_Token_Field } from "../utils/common";
import type { User } from "../types/authSlice";

interface ProfileState {
  user: User | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: ProfileState = {
  user: null,
  status: "idle",
  error: null,
};

export const fetchUserProfile = createAsyncThunk<User, void, { rejectValue: string }>(
  "profile/fetchUserProfile",
  async (_, { rejectWithValue }) => {
    try {
      const token = Cookies.get(Access_Token_Field);
      if (!token) throw new Error("No token found");

      const result = await get(URLs.get_user, token); 
      console.log("result==>",result)
      if (!result?.response) throw new Error("Get profile failed");
      return result.response as User;
    } catch (err: any) {
      return rejectWithValue(err.message || "Get profile failed");
    }
  }
);

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    clearProfile: (state) => {
      state.user = null;
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserProfile.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchUserProfile.fulfilled, (state, action: PayloadAction<User>) => {
        state.status = "succeeded";
        state.user = action.payload;
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      });
  },
});

export const { clearProfile } = profileSlice.actions;
export default profileSlice.reducer;
