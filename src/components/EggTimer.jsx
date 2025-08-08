import { useEffect, useState, useRef } from "react";
import bell from "../assets/bell.wav";
import bgImage from "../assets/background3.png";
import back from "../assets/back-btn.png";

export default function EggTimer({ duration, onReset }) {
  const [secondsLeft, setSecondsLeft] = useState(duration * 60);
  const intervalRef = useRef(null);
  const audioRef = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          const sound = new Audio(bell);
          audioRef.current = sound;
          sound.play();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Cleanup on unmount
    return () => {
      clearInterval(intervalRef.current);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    };
  }, []);

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  const handleBack = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    clearInterval(intervalRef.current);
    onReset();
  };

  return (
    <div
      style={{
        height: "100vh",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        color: "white",
        fontSize: "2rem",
        fontWeight: "bold",
        userSelect: "none",
      }}
    >
      <img
        src={back}
        alt="Back"
        onClick={handleBack}
        style={{
          position: "absolute",
          left: "20px",
          top: "50%",
          transform: "translateY(-50%)",
          cursor: "pointer",
          userSelect: "none",
          width: "120px",
          height: "120px",
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          paddingTop: "75px", //move down or up
        }}
      >
        <h2
          style={{
            margin: 0,
            fontFamily: '"Press Start 2P", monospace',
            fontWeight: "normal",
            fontSize: "2.1rem",
          }}
        >
          {formatTime(secondsLeft)}
        </h2>
      </div>
    </div>
  );
}
