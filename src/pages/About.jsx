function About() {
  return (
    <div className="page">
      <section className="page-header">
        <p className="eyebrow">About the Blog</p>
        <h1>Sharing clear, practical technology knowledge.</h1>
        <p>
          Tech Horizon exists to make hardware, software, networking, cybersecurity, and emerging innovation easier to understand.
          Our goal is to educate readers with thoughtful articles that balance depth and clarity.
        </p>
        <p>
          Whether you are a developer, an IT professional, or a technology enthusiast, this blog helps you translate complex ideas into useful insight.
          We focus on real-world trends, tools, and strategies that help you make smarter decisions and stay ahead in a fast-moving field.
        </p>
      </section>

      <div className="about-grid">
        <section className="about-box">
          <h2>What you will find here</h2>
          <ul>
            <li>Guides to computer hardware and modern devices</li>
            <li>Software development insights and coding best practices</li>
            <li>Networking concepts and cloud architecture basics</li>
            <li>Cybersecurity awareness and digital safety tips</li>
            <li>Emerging technology coverage, from AI to edge computing</li>
            <li>Practical advice for building resilient, secure systems</li>
          </ul>
        </section>

        <section className="about-box">
          <h2>Our approach</h2>
          <p>
            Every article is written with a focus on accessibility, accuracy, and actionability.
            We break down tough topics into clear explanations, and we include practical examples so readers can apply what they learn.
          </p>
          <p>
            Tech Horizon is designed to be a trusted resource for readers who want to understand not just what technology does, but how it works and why it matters.
          </p>
        </section>
      </div>
    </div>
  );
}

export default About;
