const LLMToggle = ({ useMock, onToggle, hasApiKey }) => {
  const handleToggle = () => {
    if (!hasApiKey && !useMock) {
      alert(
        "OpenAI API key not configured. Please set OPENAI_API_KEY in your backend .env file."
      );
      return;
    }
    onToggle(!useMock);
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "1rem",
        marginBottom: "1.5rem",
        padding: "1rem",
        backgroundColor: "white",
        borderRadius: "4px",
        border: "1px solid #e0e0e0",
      }}
    >
      <span style={{ fontSize: "0.9rem", color: "#666" }}>LLM Mode:</span>
      <label
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          cursor: hasApiKey || useMock ? "pointer" : "not-allowed",
          opacity: hasApiKey || useMock ? 1 : 0.6,
        }}
      >
        <input
          type="checkbox"
          checked={!useMock}
          onChange={handleToggle}
          disabled={!hasApiKey && useMock}
          style={{
            width: "40px",
            height: "20px",
            cursor: hasApiKey || useMock ? "pointer" : "not-allowed",
          }}
        />
        <span
          style={{
            fontSize: "0.9rem",
            fontWeight: useMock ? "normal" : "bold",
          }}
        >
          {useMock ? "Mock Mode" : "Real LLM Mode"}
        </span>
      </label>
      {!hasApiKey && (
        <span
          style={{
            fontSize: "0.8rem",
            color: "#ff6b6b",
          }}
        >
          API key not configured
        </span>
      )}
    </div>
  );
};

export default LLMToggle;
