// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import axios from "axios";

// const BASE_URL = import.meta.env.VITE_BASE_URL;

// // Fetch suggested communities async thunk
// export const fetchSuggestedCommunities = createAsyncThunk(
//   "community/fetchSuggestedCommunities",
//   async (_, { getState, rejectWithValue }) => {
//     try {
//       const token = getState().auth.newsToken;

//       if (!token) {
//         console.error("Token not found in auth state");
//         return rejectWithValue("Authentication token is missing");
//       }

//       console.log("Making API request with token:", token);

//       const response = await axios.post(
//         // `${BASE_URL}/common/suggested_communities`,
//         "https://api.meebuddy.com/app/v5/common/suggested_communities",
//         {
//           version: "new",
//         },
//         {
//           headers: {
//             "X-Meebuddy-Token":token,
//             "Content-Type": "application/json",
//           },
//         }
//       );

//       if (!response.data) {
//         return rejectWithValue("No data received from server");
//       }

//       console.log("API Response:", response.data);
//       return response.data;
//     } catch (error) {
//       console.error("API Error:", error.response || error);
//       return rejectWithValue(
//         error.response?.data?.message ||
//           error.message ||
//           "Failed to fetch suggested communities"
//       );
//     }
//   }
// );

// const communitySlice = createSlice({
//   name: "community",
//   initialState: {
//     suggestedCommunities: [],
//     status: "idle", // "idle" | "loading" | "succeeded" | "failed"
//     error: null,
//   },
//   reducers: {
//     clearCommunities: (state) => {
//       state.suggestedCommunities = [];
//       state.status = "idle";
//       state.error = null;
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchSuggestedCommunities.pending, (state) => {
//         state.status = "loading";
//         state.error = null;
//       })
//       .addCase(fetchSuggestedCommunities.fulfilled, (state, action) => {
//         state.status = "succeeded";
//         state.suggestedCommunities = action.payload;
//         state.error = null;
//       })
//       .addCase(fetchSuggestedCommunities.rejected, (state, action) => {
//         state.status = "failed";
//         state.error =
//           action.payload || "An error occurred while fetching communities";
//         console.error("Reducer Error State:", action.payload);
//       });
//   },
// });

// export const { clearCommunities } = communitySlice.actions;
// export default communitySlice.reducer;










import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const BASE_URL = import.meta.env.VITE_BASE_URL;


export const fetchSuggestedCommunities = createAsyncThunk(
  "community/fetchSuggestedCommunities",
  async (_, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.newsToken;
      if (!token) return rejectWithValue("Authentication token is missing");

      const { data } = await axios.post(
        // `${BASE_URL}/common/suggested_communities`,
        "https://api.meebuddy.com/app/v5/common/suggested_communities",
        { version: "new" },
        {
          headers: {
            "X-Meebuddy-Token": token,
            "Content-Type": "application/json",
          },
        }
      );
      return data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message ?? err.message ?? "Failed to fetch"
      );
    }
  }
);


export const fetchMyCommunities = createAsyncThunk(
  "community/fetchMyCommunities",
  async (_, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.newsToken;
      if (!token) return rejectWithValue("Authentication token is missing");

      const { data } = await axios.post(
        // `${BASE_URL}/common/my-communities`,
        "https://api.meebuddy.com/app/v5/news/community/my-communities",
        { version: "new" },
        {
          headers: {
            "X-News-Token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuZXdzX3VzZXJfZGF0YSI6eyJpZCI6IjY4M2VkOTE1NTcxMzM3OWFlMDQ2ZmM3NSJ9LCJpYXQiOjE3NTAwNjkwMDEsImV4cCI6MTc4MTYwNTAwMX0.6yNnzKOxNbc-SQi8VmjnfbDR-pWRmo6dthc8EPDBN0o",
            "Content-Type": "application/json",
          },
        }
      );
      return data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message ?? err.message ?? "Failed to fetch"
      );
    }
  }
);


const communitySlice = createSlice({
  name: "community",
  initialState: {
    /* suggested_communities */
    suggestedCommunities: [],
    suggestedStatus: "idle",
    suggestedError: null,

    /* my‑communities */
    myCommunities: [],
    myStatus: "idle",
    myError: null,
  },
  reducers: {
    clearSuggestedCommunities: (state) => {
      state.suggestedCommunities = [];
      state.suggestedStatus = "idle";
      state.suggestedError = null;
    },
    clearMyCommunities: (state) => {
      state.myCommunities = [];
      state.myStatus = "idle";
      state.myError = null;
    },
  },
  extraReducers: (builder) => {
    /* suggested_communities */
    builder
      .addCase(fetchSuggestedCommunities.pending, (state) => {
        state.suggestedStatus = "loading";
        state.suggestedError = null;
      })
      .addCase(fetchSuggestedCommunities.fulfilled, (state, action) => {
        state.suggestedStatus = "succeeded";
        state.suggestedCommunities = action.payload;
      })
      .addCase(fetchSuggestedCommunities.rejected, (state, action) => {
        state.suggestedStatus = "failed";
        state.suggestedError =
          action.payload ?? "Error while fetching suggested communities";
      });

    /* my-communities */
    builder
      .addCase(fetchMyCommunities.pending, (state) => {
        state.myStatus = "loading";
        state.myError = null;
      })
      .addCase(fetchMyCommunities.fulfilled, (state, action) => {
        state.myStatus = "succeeded";
        state.myCommunities = action.payload;
      })
      .addCase(fetchMyCommunities.rejected, (state, action) => {
        state.myStatus = "failed";
        state.myError =
          action.payload ?? "Error while fetching my communities";
      });
  },
});

export const { clearSuggestedCommunities,clearMyCommunities } = communitySlice.actions;
export default communitySlice.reducer;
