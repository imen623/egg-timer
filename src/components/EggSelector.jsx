import bgImage from "../assets/background2.png";
import s from "../assets/soft.png";
import m from "../assets/medium.png";
import h from "../assets/hard.png";
import v from "../assets/VeryHard.png";

export default function EggSelector({ onSelect }) {
  const eggTypes = [
    { label: "Soft", time: 3, img: s },
    { label: "Medium", time: 5, img: m },
    { label: "Hard", time: 7, img: h },
    { label: "Very Hard", time: 10, img: v },
  ];
  return (
    <div
      style={{
        height: "100vh",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "start",
        position: "relative",
      }}
    >
      <div
        style={{
          marginTop: "120px", // move grid content down or up
          display: "grid",
          gridTemplateColumns: "repeat(2, auto)",
          gridTemplateRows: "repeat(2, auto)",
          gap: "20px",
        }}
      >
        {eggTypes.map((egg) => (
          <button
            key={egg.label}
            onClick={() => onSelect(egg.time)}
            style={{
              background: "none",
              border: "none",
              padding: 0,
              margin: 0,
              cursor: "pointer",
              outline: "none",
              display: "block",
            }}
            //  aria-label={egg.label}
            // title={egg.label}
          >
            <img
              src={egg.img}
              alt={egg.label}
              style={{
                display: "block",
                width: "210px",
                height: "210px",
                objectFit: "contain",
                margin: 0,
                padding: 0,
                transition: "transform 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
              }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
