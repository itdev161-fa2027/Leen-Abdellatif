import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import PostCard from '../components/PostCard';
import { getPosts } from '../services/api';
import { AuthContext } from '../context/authContext';
import './Home.css';

const Home = () => {
  const [category, setCategory] = useState('');
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const controller = new AbortController();

    const fetchPosts = async () => {
      try {
        const data = await getPosts(category, controller.signal);

        if (!controller.signal.aborted) {
          setPosts(data);
          setError(null);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(
            'Failed to load posts. Make sure the backend server is running.',
          );
          console.error(err);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchPosts();

    return () => controller.abort();
  }, [category]);

  const handleCategoryChange = (event) => {
    setLoading(true);
    setCategory(event.target.value);
  };

  return (
    <div className="container">
      <div className="home-header">
        <h1>Recent Posts</h1>
        {user ? (
          <Link to="/posts/create" className="create-post-button">
            Create New Post
          </Link>
        ) : (
          <p className="auth-message">
            <Link to="/login">Login</Link> or{' '}
            <Link to="/register">register</Link> to create posts.
          </p>
        )}
      </div>

      <div className="category-filter">
        <label htmlFor="category-filter">Filter by category</label>{' '}
        <select
          id="category-filter"
          value={category}
          onChange={handleCategoryChange}
        >
          <option value="">All</option>
          <option value="General">General</option>
          <option value="Technology">Technology</option>
          <option value="Lifestyle">Lifestyle</option>
          <option value="Tutorial">Tutorial</option>
        </select>
      </div>

      {loading ? (
        <p className="loading" role="status">Loading posts...</p>
      ) : error ? (
        <p className="error" role="alert">{error}</p>
      ) : posts.length === 0 ? (
        <div className="no-posts">
          <p>
            {category
              ? 'No posts in this category yet.'
              : 'No posts yet. Check back later!'}
          </p>
        </div>
      ) : (
        <div className="posts-list">
          {posts.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;