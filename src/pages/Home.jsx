import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import posts from '../data/posts';

function Home() {
  const featuredPosts = posts.filter((post) => post.featured);
  const latestPosts = posts.slice(0, 6);
  const categories = ['Hardware', 'Programming', 'Networking', 'Cybersecurity', 'AI'];
  const heroImages = [
    '/alden.png',
    '/bleach.jpg',
    '/kanye.png',
    '/sonic.png',
    '/speed.png',
    '/bice.jpg',
    '/bleh.jpg',
    '/boseth.png',
    '/Caloocan Boy.jpg',
    '/GWAPONG MA ASIM.jpg',
    '/He knows things about us we don\'t even know.jpg',
    '/i see u.jpg',
    '/justin.png',
    '/TANİYAN varmiiii.jpg',
    '/weakdays.jpg',
    'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&w=1200&q=80',
  ];
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveImage(Math.floor(Math.random() * heroImages.length));
    }, 4000);

    return () => window.clearInterval(timer);
  }, [heroImages.length]);

  return (
    <div className="page home-page">
      <section className="hero">
        <div>
          <p className="eyebrow">Technology insights for curious minds</p>
          <div className="hero-row">
            <h1>Explore the ideas shaping modern computing.</h1>
            <div className="hero-media hero-media-mobile">
              {heroImages.map((image, index) => (
                <img
                  key={image}
                  src={image}
                  alt={`Technology showcase ${index + 1}`}
                  className={index === activeImage ? 'active' : ''}
                />
              ))}
            </div>
          </div>
          <p>
            Discover practical guides on hardware, software, programming, cybersecurity, and the future of innovation.
          </p>
          <div className="hero-actions">
            <Link to="/blog" className="btn btn-primary">Read the Blog</Link>
            <Link to="/about" className="btn btn-secondary">Learn More</Link>
          </div>
        </div>
        <div className="hero-media hero-media-desktop">
          {heroImages.map((image, index) => (
            <img
              key={image}
              src={image}
              alt={`Technology showcase ${index + 1}`}
              className={index === activeImage ? 'active' : ''}
            />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <h2>Featured Articles</h2>
          <Link to="/blog">View all posts</Link>
        </div>
        <div className="card-grid">
          {featuredPosts.map((post) => (
            <Link key={post.id} to={`/blog/${post.slug}`} className="card-link">
              <article className="card">
                <div className="card-image-link">
                  <img src={post.image} alt={post.title} />
                </div>
                <div className="card-body">
                  <p className="card-category">{post.category}</p>
                  <h3>{post.title}</h3>
                  <p>{post.description}</p>
                  <span className="text-link">Read More →</span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <h2>Latest Posts</h2>
          <Link to="/blog">See all</Link>
        </div>
        <div className="list-stack">
          {latestPosts.map((post) => (
            <Link key={post.id} to={`/blog/${post.slug}`} className="card-link list-card-link">
              <article className="list-item">
                <div>
                  <p className="card-category">{post.category}</p>
                  <h3>{post.title}</h3>
                  <p>{post.description}</p>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <h2>Popular Categories</h2>
        </div>
        <div className="chip-row">
          {categories.map((category) => (
            <span key={category} className="chip">{category}</span>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
