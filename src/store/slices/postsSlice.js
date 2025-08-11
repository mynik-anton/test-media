import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import PostsService from "../../services/PostsService";

export const fetchPosts = createAsyncThunk("posts/fetchPosts", async ({ limit, skip }) => {
  const data = await PostsService.getPosts(limit, skip);
  return data;
});

const postsSlice = createSlice({
  name: "posts",
  initialState: {
    items: [],
    loading: false,
    hasMore: true,
    skip: 0,
  },
  reducers: {
    incrementSkip: (state) => {
      if (!state.loading) {
        state.skip += 10;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        const existingIds = new Set(state.items.map((post) => post.id));
        const newPosts = action.payload.posts.filter((post) => !existingIds.has(post.id));
        state.items = [...state.items, ...newPosts];
        if (action.payload.posts.length < 10) {
          state.hasMore = false;
        }
      })
      .addCase(fetchPosts.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const { incrementSkip } = postsSlice.actions;
export default postsSlice.reducer;
