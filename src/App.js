import { useState } from "react";

export default function BloodPressureApp() {
  const [weight, setWeight] = useState("");
  const [bp, setBp] = useState(null);

  const checkBP = () => {
    const w = Number(weight);

    if (!w || w < 0) {
      setBp({ reading: "Invalid", status: "Enter a valid weight", level: 0 });
      return;
    }

    if (w < 50) {
      setBp({ reading: "100/65 mmHg", status: "Low", level: 10 });
    } else if (w >= 50 && w <= 79) {
      setBp({ reading: "120/80 mmHg", status: "Normal", level: 35 });
    } else if (w >= 80 && w <= 99) {
      setBp({ reading: "135/88 mmHg", status: "Elevated", level: 65 });
    } else if (w >= 100) {
      setBp({ reading: "150/95 mmHg", status: "High", level: 90 });
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Blood Pressure Gauge</h2>

      <input
        type="number"
        placeholder="Enter weight (kg)"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
        style={styles.input}
      />

      <button onClick={checkBP} style={styles.button}>
        Check Bps
      </button>

      {bp && (
        <div style={{ marginTop: "20px", textAlign: "center" }}>
          <h3>{bp.reading}</h3>
          <p>Status: <strong>{bp.status}</strong></p>

          {/* Gauge */}
          <div style={styles.gaugeTrack}>
            <div style={{ ...styles.gaugeIndicator, left: `${bp.level}%` }}></div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    width: "350px",
    margin: "40px auto",
    padding: "20px",
    borderRadius: "10px",
    background: "#8b6969",
    textAlign: "center",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  },
  title: {
    fontWeight: "bold",
    marginBottom: "15px",
  },
  input: {
    padding: "10px",
    width: "100%",
    marginBottom: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "10px 15px",
    width: "100%",
    border: "none",
    borderRadius: "5px",
    background: "#09ff00",
    color: "#000000",
    cursor: "pointer",
    fontWeight: "bold",
  },
  gaugeTrack: {
    marginTop: "25px",
    width: "100%",
    height: "10px",
    background: "#ddd",
    borderRadius: "5px",
    position: "relative",
  },
  gaugeIndicator: {
    position: "absolute",
    width: "15px",
    height: "15px",
    background: "red",
    borderRadius: "50%",
    top: "-3px",
    transition: "left 0.4s ease",
  },
};
