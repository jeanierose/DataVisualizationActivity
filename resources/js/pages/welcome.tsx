import React from "react";
import FeedChart from "../components/FeedChart";

export default function Welcome() {
  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* Main Dashboard Title */}
        <h1 style={styles.title}>Feed Sales Analytics Dashboard</h1>

        {/* The Card with Elevation and Border */}
        <div style={styles.card}>
          <FeedChart />
        </div>
        
        
      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  page: {
    backgroundColor: "#f0f2f5", // Light grey background
    minHeight: "100vh",
    padding: "40px 20px",
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
  },
  container: {
    maxWidth: "1300px",
    margin: "0 auto",
  },
  title: {
    marginBottom: "30px",
    color: "#1a202c",
    fontSize: "2.2rem",
    fontWeight: "700",
    textAlign: "left",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: "40px",
    borderRadius: "15px",
    border: "1px solid #dee2e6",
    // Elevation / Shadow restored here
    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)", 
    marginBottom: "40px",
  },
  footer: {
    textAlign: "center",
    color: "#a0aec0",
    fontSize: "0.9rem",
  }
};