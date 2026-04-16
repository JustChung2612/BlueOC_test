import './PostForm.css';
import { useState } from 'react';
import { usePostStore } from '../Zustand/usePostStore';

const PostForm = () => {

  const { createPost, loading } = usePostStore();

  const [form, setForm] = useState({
    title: "",
    body: "",
    userId: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await createPost(form);

    // reset form
    setForm({
      title: "",
      body: "",
      userId: ""
    });
  };

  return (
    <div className='form'>
      <h1>Create New Posts</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Title:</label>
          <br />
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Body:</label>
          <br />
          <textarea
            name="body"
            value={form.body}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>User ID:</label>
          <br />
          <input
            type="number"
            name="userId"
            value={form.userId}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default PostForm;