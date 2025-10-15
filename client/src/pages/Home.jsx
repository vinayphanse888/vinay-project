import React from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div
      style={{
        position: "relative",
        height: "100vh",
        width: "100%",
        overflow: "hidden",
      }}
    >
      {/* Background Image */}
      <div
        style={{
          backgroundImage: "url('/img/bglmg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "brightness(80%)", // slightly darkened background
          height: "100%",
          width: "100%",
          position: "absolute",
          top: 0,
          left: 0,
          zIndex: -1,
        }}
      ></div>

      {/* Content */}
      <div
        style={{
          color: "black", // 🖤 changed from white to black
          textAlign: "center",
          padding: "40px",
          position: "relative",
          top: "35%",
          transform: "translateY(-50%)",
        }}
      >
        <h1
          style={{
            fontSize: "3rem",
            fontWeight: "bold",
            color: "black", // 🖤 black heading
          }}
        >
          FIND MY NOTES
        </h1>

        <p
          style={{
            maxWidth: "800px",
            margin: "20px auto",
            fontSize: "1.1rem",
            lineHeight: "1.6",
            color: "black", // 🖤 black paragraph text
          }}
        >
          Welcome to Find My Notes – where students unite for effortless
          organization, access, and sharing of PDF notes. Say goodbye to
          scattered notebooks; streamline your study routine and embark on a
          journey to academic excellence. Simplify your student life, make your
          notes work for you – discover a new era of innovation, start today.
        </p>

        <div style={{ marginTop: "30px" }}>
          <Link
            to="/login"
            style={{
              marginRight: "15px",
              padding: "10px 20px",
              backgroundColor: "#007bff",
              color: "white",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Login
          </Link>
          <Link
            to="/signup"
            style={{
              padding: "10px 20px",
              backgroundColor: "#007bff",
              color: "white",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Signup
          </Link>
        </div>
      </div>

      {/* Footer */}
      <div style={{ position: "absolute", bottom: 0, width: "100%" }}>
        <Footer />
      </div>
    </div>
  );
};

export default Home;
