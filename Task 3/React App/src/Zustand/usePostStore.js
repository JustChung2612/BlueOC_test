import { create } from "zustand";
import axios from 'axios';

export const usePostStore = create((set) => ({
    posts: [],
    loading: false,

    fetchAllPosts: async () => {
        set({loading: true});
        try {
            const res = await axios.get('https://jsonplaceholder.typicode.com/posts');
            set({ posts: res.data, loading: false });
        } catch(error) {
            set({loading: false});
            console.log(error.message || 'Failed to fetch Posts' );

        }
    },
    
    createPost: async (newPost) => {
        set({ loading: true });

        try {
            const res = await axios.post(
                'https://jsonplaceholder.typicode.com/posts',
                {
                    ...newPost,
                    userId: Number(newPost.userId)
                }
            );

            
            set((state) => ({
                posts: [res.data, ...state.posts],
                loading: false
            }));
            alert("Successfully Added New Post !!")

        } catch (error) {
            set({ loading: false });
            console.log(error.message || 'Failed to create post');
        }
    }

}));