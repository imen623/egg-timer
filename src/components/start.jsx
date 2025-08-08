import startbtn from "../assets/start-btn.png";
import bgImage from "../assets/background1.png";

export default function Start({ onStart }) {
  return (
    <div
      style={{
        textAlign: "center",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        position: "relative",
      }}
    >
      <img
        src={startbtn}
        onClick={onStart}
        style={{
          position: "absolute",
          left: "50%",
          top: "70%",
          transform: "translate(-50%, -50%)",
          width: "200px",
          cursor: "pointer",
          transition: "transform 0.3s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translate(-50%, calc(-50% - 5px))";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translate(-50%, -50%)";
        }}
      />
    </div>
  );
}
