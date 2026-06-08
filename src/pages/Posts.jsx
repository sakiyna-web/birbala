function Posts() {
  const posts = [
    {
      id: 1,
      title: "What is React?",
      description: "A JavaScript library for building user interfaces.",
    },
    {
      id: 2,
      title: "What is JSX?",
      description: "JSX allows you to write HTML inside JavaScript.",
    },
    {
      id: 3,
      title: "What is useState?",
      description: "A React Hook used to manage component state.",
    },
  ];

  return (
    <div
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "20px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "40px",
          fontSize: "clamp(2rem, 5vw, 3rem)",
        }}
      >
        Blog Posts
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
          gap: "20px",
        }}
      >
        {posts.map((post) => (
          <div
            key={post.id}
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "15px",
              boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
            }}
          >
            <h2>{post.title}</h2>

            <p
              style={{
                color: "#666",
                lineHeight: "1.6",
              }}
            >
              {post.description}
            </p>

            <button
              style={{
                padding: "10px 20px",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Read More
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Posts;