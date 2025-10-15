import React from "react";

const Upload = () => {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Upload Notes</h2>
      <p>Select a file to upload:</p>
      <input type="file" />
      <br /><br />
      <button style={{ padding: "10px 20px", background: "#007bff", color: "#fff", border: "none", borderRadius: "5px" }}>
        Upload
      </button>
    </div>
  );
};

export default Upload;

