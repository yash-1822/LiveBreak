// src/store/communityFeedSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const COMMUNITY_FEED_URL =
  "https://api.meebuddy.com/app/v5/news/community/feed";
  
export const fetchCommunityFeed = createAsyncThunk(
  "communityFeed/fetch",
  async (
    {
      community_id,
      last_id = "",      // send '' on first call
      country = "IN",
    },
    { rejectWithValue }
  ) => {
    try {
      const { data } = await axios.post(
        COMMUNITY_FEED_URL,
        {
          community_id,
          last_id,        // <-- pagination cursor
          country,
          version: "new",
        },
        {
          headers: {
            "x-news-token":
              "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuZXdzX3VzZXJfZGF0YSI6eyJpZCI6IjY4M2VkOTE1NTcxMzM3OWFlMDQ2ZmM3NSJ9LCJpYXQiOjE3NTAwNjkwMDEsImV4cCI6MTc4MTYwNTAwMX0.6yNnzKOxNbc-SQi8VmjnfbDR-pWRmo6dthc8EPDBN0o",
          },
        }
      );

      const newPosts = data?.data ?? [];
      return {
        posts: newPosts,
        lastPost: newPosts.at(-1)?._id ?? "",
        hasMore: newPosts.length > 0,
      };
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch community feed"
      );
    }
  }
);



const communityFeedSlice = createSlice({
  name: "communityFeed",
  initialState: {
    posts: [],
    loading: false,
    error: null,
    hasMore: true,
    lastId: "",
    communityId: "",
  },
  reducers: {
    clearCommunityFeed(state) {
      state.posts = [];
      state.hasMore = true;
      state.lastId = "";
      state.error = null;
    },
    setCommunityId(state, action) {
      if (state.communityId !== action.payload) {
        state.communityId = action.payload;
        state.posts = [];
        state.hasMore = true;
        state.lastId = "";
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCommunityFeed.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCommunityFeed.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.posts.push(...payload.posts);
        state.lastId = payload.lastPost;
        state.hasMore = payload.hasMore;
      })
      .addCase(fetchCommunityFeed.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload;
      });
  },
});

export const { clearCommunityFeed, setCommunityId } =communityFeedSlice.actions;
export default communityFeedSlice.reducer;







// // src/store/communityFeedSlice.js
// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import axios from "axios";

// const COMMUNITY_FEED_URL =
//   "https://api.meebuddy.com/app/v5/news/community/feed";

// export const fetchCommunityFeed = createAsyncThunk(
//   "communityFeed/fetch",
//   async (
//     { community_id, last_id = "", country = "IN" },
//     { rejectWithValue }
//   ) => {
//     try {
//       const { data } = await axios.post(
//         COMMUNITY_FEED_URL,
//         { community_id, last_id, country, version: "new" },
//         {
//           headers: {
//             "x-news-token":
//               "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuZXdzX3VzZXJfZGF0YSI6eyJpZCI6IjY4M2VkOTE1NTcxMzM3OWFlMDQ2ZmM3NSJ9LCJpYXQiOjE3NTAwNjkwMDEsImV4cCI6MTc4MTYwNTAwMX0.6yNnzKOxNbc-SQi8VmjnfbDR-pWRmo6dthc8EPDBN0o",
//           },
//         }
//       );

//       const newPosts = data?.data ?? [];
//       return {
//         posts: newPosts,
//         lastPost: newPosts.at(-1)?._id ?? "",
//         hasMore: newPosts.length > 0,
//       };
//     } catch (err) {
//       return rejectWithValue(
//         err.response?.data?.message || "Failed to fetch community feed"
//       );
//     }
//   }
// );


// export const fetchCommunityGlobalFeed = createAsyncThunk(
//   "communityFeed/fetchGlobal",
//   async (
//     { last_id = "", country = "IN" },
//     { rejectWithValue }
//   ) => {
//     try {
//       const { data } = await axios.post(
//         COMMUNITY_FEED_URL,
//         { last_id, country, version: "new" },
//         {
//           headers: {
//             "x-news-token":
//               "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuZXdzX3VzZXJfZGF0YSI6eyJpZCI6IjY4M2VkOTE1NTcxMzM3OWFlMDQ2ZmM3NSJ9LCJpYXQiOjE3NTAwNjkwMDEsImV4cCI6MTc4MTYwNTAwMX0.6yNnzKOxNbc-SQi8VmjnfbDR-pWRmo6dthc8EPDBN0o",
//           },
//         }
//       );

//       const newPosts = data?.data ?? [];
//       return {
//         posts: newPosts,
//         lastPost: newPosts.at(-1)?._id ?? "",
//         hasMore: newPosts.length > 0,
//       };
//     } catch (err) {
//       return rejectWithValue(
//         err.response?.data?.message || "Failed to fetch global feed"
//       );
//     }
//   }
// );


// const communityFeedSlice = createSlice({
//   name: "communityFeed",
//   initialState: {
//     posts: [],
//     loading: false,
//     error: null,
//     hasMore: true,
//     lastId: "",
//     communityId: "",

//     globalPosts: [],
//     globalLoading: false,
//     globalError: null,
//     globalHasMore: true,
//     globalLastId: "",
//   },
//   reducers: {
//     clearCommunityFeed(state) {
//       state.posts = [];
//       state.hasMore = true;
//       state.lastId = "";
//       state.error = null;
//     },
//     clearGlobalFeed(state) {
//       state.globalPosts = [];
//       state.globalHasMore = true;
//       state.globalLastId = "";
//       state.globalError = null;
//     },
//     setCommunityId(state, action) {
//       if (state.communityId !== action.payload) {
//         state.communityId = action.payload;
//         state.posts = [];
//         state.hasMore = true;
//         state.lastId = "";
//       }
//     },
//   },

//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchCommunityFeed.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchCommunityFeed.fulfilled, (state, { payload }) => {
//         state.loading = false;
//         state.posts.push(...payload.posts);
//         state.lastId = payload.lastPost;
//         state.hasMore = payload.hasMore;
//       })
//       .addCase(fetchCommunityFeed.rejected, (state, { payload }) => {
//         state.loading = false;
//         state.error = payload;
//       });


//     builder
//       .addCase(fetchCommunityGlobalFeed.pending, (state) => {
//         state.globalLoading = true;
//         state.globalError = null;
//       })
//       .addCase(fetchCommunityGlobalFeed.fulfilled, (state, { payload }) => {
//         state.globalLoading = false;
//         state.globalPosts.push(...payload.posts);
//         state.globalLastId = payload.lastPost;
//         state.globalHasMore = payload.hasMore;
//       })
//       .addCase(fetchCommunityGlobalFeed.rejected, (state, { payload }) => {
//         state.globalLoading = false;
//         state.globalError = payload;
//       });
//   },
// });

// export const {
//   clearCommunityFeed,
//   clearGlobalFeed,
//   setCommunityId,
// } = communityFeedSlice.actions;

// export default communityFeedSlice.reducer;
