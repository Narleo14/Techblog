import { Link } from 'react-router-dom';
import posts from '../data/posts';

function Blog() {
  return (
    <div className="page">
      <section className="page-header">
        <p className="eyebrow">Blog Archive</p>
        <h1>Browse insightful technology articles.</h1>
        <p>From hardware trends to software security, each story is written to help you grow your digital knowledge.</p>
      </section>

      <section className="card-grid">
        {posts.map((post) => (
          <Link key={post.id} to={`/blog/${post.slug}`} className="card-link">
            <article className="card">
              <div className="card-image-link">
                <img src={post.image} alt={post.title} />
              </div>
              <div className="card-body">
                <div className="meta-row">
                  <span className="card-category">{post.category}</span>
                  <span>{post.date}</span>
                </div>
                <h3>{post.title}</h3>
                <p>{post.description}</p>
                <div className="meta-row author-row">
                  <span>By {post.author}</span>
                  <span className="text-link">Read More</span>
                </div>
              </div>
            </article>
          </Link>
        ))}
      </section>
    </div>
  );
}

export default Blog;
