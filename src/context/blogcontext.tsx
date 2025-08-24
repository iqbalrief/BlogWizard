"use client";
import { createContext, useContext, useEffect, useReducer } from "react";
import type { BlogPost, BlogDraft } from "../lib/types";


interface BlogState { posts: BlogPost[] }


type Action =
    | { type: "ADD_POST"; payload: BlogPost }
    | { type: "SET_POSTS"; payload: BlogPost[] }
    | { type: "UPDATE_POST"; payload: { id: string; updates: Partial<BlogDraft> } }
    | { type: "DELETE_POST"; payload: { id: string } };

function reducer(state: BlogState, action: Action): BlogState {
    switch (action.type) {
        case "SET_POSTS":
            return { ...state, posts: action.payload };
        case "ADD_POST":
            return { ...state, posts: [action.payload, ...state.posts] };
        case "UPDATE_POST":
            return {
                ...state,
                posts: state.posts.map((p) =>
                    p.id === action.payload.id ? { ...p, ...action.payload.updates } : p
                ),
            };
        case "DELETE_POST":
            return { ...state, posts: state.posts.filter((p) => p.id !== action.payload.id) };
        default:
            return state;
    }
}


const STORAGE_KEY = "blog_posts_v1";


function loadPosts(): BlogPost[] {
    if (typeof window === "undefined") return [];
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? (JSON.parse(raw) as BlogPost[]) : [];
    } catch {
        return [];
    }
}


function savePosts(posts: BlogPost[]) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    } catch {
        // ignore quota errors
    }
}


const BlogCtx = createContext<{
    posts: BlogPost[];
    addPost: (draft: BlogDraft) => BlogPost;
    updatePost: (id: string, updates: Partial<BlogDraft>) => void;
    deletePost: (id: string) => void;
} | null>(null);


export function BlogProvider({ children }: { children: React.ReactNode }) {
    const [state, dispatch] = useReducer(reducer, { posts: [] });


    // Load on mount
    useEffect(() => {
        dispatch({ type: "SET_POSTS", payload: loadPosts() });
    }, []);


    // Persist on change
    useEffect(() => {
        savePosts(state.posts);
    }, [state.posts]);


    const addPost = (draft: BlogDraft) => {
        const post: BlogPost = {
            ...draft,
            id: crypto.randomUUID(),
            createdAt: new Date().toISOString(),
        };
        dispatch({ type: "ADD_POST", payload: post });
        return post;
    };


    const updatePost = (id: string, updates: Partial<BlogDraft>) => {
        dispatch({ type: "UPDATE_POST", payload: { id, updates } });
    };

    const deletePost = (id: string) => {
        dispatch({ type: "DELETE_POST", payload: { id } });
    };


    return (
        <BlogCtx.Provider value={{ posts: state.posts, addPost, updatePost, deletePost }}>
            {children}
        </BlogCtx.Provider>
    );
}


export function useBlog() {
    const ctx = useContext(BlogCtx);
    if (!ctx) throw new Error("useBlog must be used within BlogProvider");
    return ctx;
}