function Home() {
  return (
    <div
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "20px",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          fontSize: "clamp(2rem, 5vw, 3.5rem)",
          marginBottom: "20px",
        }}
      >
        Welcome to TechBlog
      </h1>

      <p
        style={{
          fontSize: "clamp(1rem, 2vw, 1.2rem)",
          color: "#555",
          marginBottom: "30px",
        }}
      >
        This website is dedicated to web development, React, JavaScript and
        modern technologies.
      </p>

      <img
        src="https://picsum.photos/1200/500"
        alt="Tech"
        style={{
          width: "100%",
          maxWidth: "100%",
          borderRadius: "15px",
          display: "block",
          marginBottom: "30px",
        }}
      />

      <div
        style={{
          background: "#f5f5f5",
          padding: "25px",
          borderRadius: "15px",
        }}
      >
        <h2>Why Learn React?</h2>

        <p
          style={{
            lineHeight: "1.8",
          }}
        >
          React helps developers build fast and interactive user interfaces
          using reusable components.
        </p>
      </div>
    </div>
  );
}

export default Home;