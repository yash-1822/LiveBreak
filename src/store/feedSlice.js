import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const BASE_URL = import.meta.env.VITE_BASE_URL;

// Fetch posts asynchronously
export const fetchPosts = createAsyncThunk(
  "feed/fetchPosts",
  async ({ page = 1,post_id="",bookmarks=false,type="",last_id = "",tag_id="",category=""}, { getState }) => {
    try {
      const response = await axios.post("https://api.meebuddy.com/app/v5/news/feed", {
        post_id,
        last_id,
        type,
        bookmarks,
        tag_id,
        posted_by: "",
        category,
        isReporter: false,
        version: "new",
      },
      {
          headers: {
            "x-news-token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuZXdzX3VzZXJfZGF0YSI6eyJpZCI6IjY4MzgwMDY2ZjJiMTdmM2RmNjRiNDYyNSJ9LCJpYXQiOjE3NDg1MDA1ODIsImV4cCI6MTc1MDkxOTc4Mn0.s4lLVnMHtFoV8LBdnPnpHnV2syJAAEyQ_M9GDMj_MVA",
          },
      }
    );

      console.log("FRom feedSlice fetchPosts method is called")

      const newPosts = response.data.data || [];
      const lastPost =
        newPosts.length > 0 ? newPosts[newPosts.length - 1]._id : "";

      return { posts: newPosts, lastPost, hasMore: newPosts.length > 0 };
    } catch (error) {
      return {
        posts: [],
        lastPost: "",
        hasMore: false,
        error: error.response?.data || "Failed to fetch posts",
      };
    }
  }
);


// export const fetchPosts = createAsyncThunk(
//   "feed/fetchPosts",
//   async ({ page = 1 }, { getState }) => {
//     try {
//       const response = await axios.post(${BASE_URL}/common/feed, {
//         post_id: "",
//         last_id: "",
//         type: "",
//         bookmarks: false,
//         tag_id: "",
//         posted_by: "",
//         isReporter: false,
//         version: "new",
//       });

//       console.log("FRom feedSlice fetchPosts method is called")

//       const newPosts = response.data.data || [];
//       const lastPost =
//         newPosts.length > 0 ? newPosts[newPosts.length - 1]._id : "";

//       return { posts: newPosts, lastPost, hasMore: newPosts.length > 0 };
//     } catch (error) {
//       return {
//         posts: [],
//         lastPost: "",
//         hasMore: false,
//         error: error.response?.data || "Failed to fetch posts",
//       };
//     }
//   }
// );



// Add new async thunk for handling likes
export const updatePostLike = createAsyncThunk(
  "feed/updatePostLike",
  async ({ post_id }, { rejectWithValue, getState }) => {
    try {
      const token = getState().auth.token;
      console.log("post id is and token is:",post_id,token)

      if (!token) {
        return rejectWithValue("No authentication token found");
      }

      const response = await axios.post(
        `${BASE_URL}/news/post/like`,
        {
          post_id,
          version: "new",
        },
        {
          // headers: {
          //   "X-News-Token":
          //     "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuZXdzX3VzZXJfZGF0YSI6eyJpZCI6IjYyMzZiZWQ5NzcwNDlmMDM1MGQ5OWZmMyJ9LCJpYXQiOjE3NDExNDk1NTIsImV4cCI6MTc3MjY4NTU1Mn0.6zvHQznRR-VriD3Gd8iGxLkeLE1weqvM0Pl0t7ykaZE",
          // },
          headers: {
            "X-News-Token":
              "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuZXdzX3VzZXJfZGF0YSI6eyJpZCI6IjY3NzBlYjUyOTY2ZDAxZTA0NTAzNmQ5NyJ9LCJpYXQiOjE3NDg4NDM5MzQsImV4cCI6MTc4MDM3OTkzNH0.FlwmGQGhBECAV9eCFhk6zHxdsO4bEqxTt7Ko6-u5ckQ",
          },
        }
      );

      // Check if response has the expected structure
      if (!response.data || !response.data.data || !response.data.data.post) {
        return rejectWithValue("Invalid response format from server");
      }

      return {
        post_id,
        likes: response.data.data.post.likes,
        liked_users: response.data.data.post.liked_users,
        dislikes: response.data.data.post.dislikes,
        disliked_users: response.data.data.post.disliked_users,
      };
    } catch (error) {
      console.error(
        "Like update error:",
        error.response?.data || error.message
      );
      return rejectWithValue(
        error.response?.data?.message || "Failed to update like"
      );
    }
  }
);

// Add new async thunk for handling dislikes
export const updatePostDislike = createAsyncThunk(
  "feed/updatePostDislike",
  async ({ post_id }, { rejectWithValue, getState }) => {
    try {
      const token = getState().auth.newsToken;
      if (!token) {
        return rejectWithValue("No authentication token found");
      }

      const response = await axios.post(
        `${BASE_URL}/news/post/dislike`,
        {
          post_id,
          version: "new",
        },
        {
          headers: {
            "X-News-Token": token,
          },
        }
      );

      // Check if response has the expected structure
      if (!response.data || !response.data.data || !response.data.data.post) {
        return rejectWithValue("Invalid response format from server");
      }

      return {
        post_id,
        likes: response.data.data.post.likes,
        liked_users: response.data.data.post.liked_users,
        dislikes: response.data.data.post.dislikes,
        disliked_users: response.data.data.post.disliked_users,
      };
    } catch (error) {
      console.error(
        "Dislike update error:",
        error.response?.data || error.message
      );
      return rejectWithValue(
        error.response?.data?.message || "Failed to update dislike"
      );
    }
  }
);

const feedSlice = createSlice({
  name: "feed",
  initialState: {
    posts: [],
    selectedTab:"",
    loading: false,
    hasMore: true,
    error: null,
    page: 1,
    modelOpen:null,
    videoModelOpen:null,
    selectedTab: {
      id: "",
      label: "Common",
    },
  },
  reducers: {
    clearFeed: (state,action) => {
      state.posts = [];
      state.hasMore = true;
      state.page = 1;
    },
    setModelOpen: (state, action) => {
      state.modelOpen = action.payload;
    },
    setVideoModelOpen: (state, action) => {
      state.videoModelOpen = action.payload;
    },
    setSelectedTab: (state, action) => {
      state.selectedTab = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.posts = [...state.posts, ...action.payload.posts];
        state.hasMore = action.payload.hasMore;
        state.loading = false;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(updatePostLike.fulfilled, (state, action) => {
        const {
          post_id,
          likes,
          liked_users,
          dislikes,
          disliked_users,
        } = action.payload;
        const post = state.posts.find((post) => post._id === post_id);
        if (post) {
          post.likes = likes;
          post.liked_users = liked_users;
          post.dislikes = dislikes;
          post.disliked_users = disliked_users;
        }
      })
      .addCase(updatePostLike.rejected, (state, action) => {
        console.error("Error updating like:", action.payload);
      })
      .addCase(updatePostDislike.fulfilled, (state, action) => {
        const {
          post_id,
          likes,
          liked_users,
          dislikes,
          disliked_users,
        } = action.payload;
        const post = state.posts.find((post) => post._id === post_id);
        if (post) {
          post.likes = likes;
          post.liked_users = liked_users;
          post.dislikes = dislikes;
          post.disliked_users = disliked_users;
        }
      })
      .addCase(updatePostDislike.rejected, (state, action) => {
        console.error("Error updating dislike:", action.payload);
      });
  },
});

export const { clearFeed,setModelOpen,setSelectedTab,setVideoModelOpen } = feedSlice.actions;
export default feedSlice.reducer;
