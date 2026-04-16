# React Redux Posts App

## Overview

This project is a simple React application that uses Redux (via Zustand for state management) to interact with an external API. The main goal is to demonstrate how to fetch data from an API, manage global state, and handle user input through a form.

The application connects to the following API:
https://jsonplaceholder.typicode.com/posts

Users can view a list of posts and create a new post using a form.

---

## Features

- Fetch and display posts from API  
- Global state management using Zustand (Redux-like approach)  
- Create new posts via a form  
- Update UI immediately after adding a new post  
- Basic loading state handling  

---

## Tech Stack

- React (Functional Components + Hooks)
- Zustand (State Management)
- Axios (API calls)
- CSS (basic styling)

---

## Project Structure
src/
│
├── component/
│ └── PostForm.jsx
│
├── Zustand/
│ └── usePostStore.js
│
├── App.jsx
├── App.css
├── index.css


---

## How It Works

### 1. Fetching Posts

When the app loads, it calls `fetchAllPosts()` inside `useEffect`.

This function:
- Sends a GET request to the API
- Stores the result in global state (`posts`)
- Updates the UI automatically

---

### 2. State Management

Instead of traditional Redux (with reducers, actions, etc.), this project uses Zustand, which is a lighter alternative.

The store (`usePostStore.js`) handles:
- posts (array)
- loading (boolean)
- fetchAllPosts()
- createPost()

---

### 3. Creating a Post

The `PostForm` component:
- Uses local state to store input values
- Calls `createPost(formData)` on submit

The `createPost` function:
- Sends a POST request to the API
- Adds the new post to the top of the list
- Updates UI instantly

---

## Key Learning Points

- How to manage global state in React
- How to structure API calls properly
- Difference between local state and global state
- Handling async operations (loading, errors)
- Controlled components in forms

---

## Installation & Run

```bash
# Clone repo
git clone <your-repo-link>

# Install dependencies
npm install

# Run project
npm run dev