function PostDetails() {
  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "0 auto",
        padding: "20px",
      }}
    >
      <h1
        style={{
          fontSize: "clamp(2rem, 5vw, 3rem)",
          marginBottom: "20px",
        }}
      >
        React Detailed Guide
      </h1>

      <img
        src="https://picsum.photos/900/400"
        alt=""
        style={{
          width: "100%",
          borderRadius: "15px",
          marginBottom: "25px",
        }}
      />

      <p
        style={{
          lineHeight: "1.8",
          fontSize: "18px",
          color: "#555",
        }}
      >
        React is an open-source JavaScript library created by Meta for building
        user interfaces.
      </p>

      <div
        style={{
          marginTop: "30px",
          background: "#f5f5f5",
          padding: "25px",
          borderRadius: "15px",
        }}
      >
        <h2>Main Features</h2>

        <ul
          style={{
            lineHeight: "2",
            fontSize: "17px",
          }}
        >
          <li>Reusable Components</li>
          <li>Virtual DOM</li>
          <li>Hooks</li>
          <li>Fast Rendering</li>
          <li>Large Community</li>
        </ul>
      </div>
    </div>
  );
}

export default PostDetails;