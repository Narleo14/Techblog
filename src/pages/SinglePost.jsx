import { Link, useParams, Navigate } from 'react-router-dom';
import posts from '../data/posts';

function SinglePost() {
  const { slug } = useParams();
  const post = posts.find((item) => item.slug === slug);

  if (!post) {
    return <Navigate to="/404" replace />;
  }

  // Show all other posts as related posts (useful on mobile to let users browse)
  const relatedPosts = posts.filter((item) => item.id !== post.id);

  return (
    <div className="page single-post">
      <article>
        <p className="eyebrow">{post.category}</p>
        <h1>{post.title}</h1>
        <div className="meta-row author-row">
          <span>By {post.author}</span>
          <span>{post.date}</span>
        </div>
        <img src={post.image} alt={post.title} className="post-image" />
        <div className="article-content">
          <p>{post.content}</p>
          <p>
            Technology evolves quickly, and staying informed helps professionals make smarter decisions. Whether you are building software or evaluating infrastructure, thoughtful learning is the key to long-term success.
          </p>
        </div>
      </article>

      <section className="section">
        <div className="section-heading">
          <h2>Related Posts</h2>
        </div>
        <div className="card-grid">
          {relatedPosts.map((item) => (
            <Link key={item.id} to={`/blog/${item.slug}`} className="card-link">
              <article className="card">
                <div className="card-image-link">
                  <img src={item.image} alt={item.title} />
                </div>
                <div className="card-body">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="text-link">Read More →</span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default SinglePost;
