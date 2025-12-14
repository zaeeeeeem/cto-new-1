import { Hero3DScene } from "./components/Hero3DScene";

export default function Home() {
  return (
    <div style={{ position: "relative", width: "100vw", height: "100vh" }}>
      {/* 3D Hero Background */}
      <Hero3DScene />

      {/* Content overlay */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
          textAlign: "center",
          color: "white",
          textShadow: "0 2px 10px rgba(0, 0, 0, 0.5)",
        }}
      >
        <h1
          style={{
            fontSize: "4rem",
            fontWeight: "bold",
            marginBottom: "1rem",
          }}
        >
          Welcome to 3D
        </h1>
        <p
          style={{
            fontSize: "1.5rem",
            maxWidth: "600px",
            lineHeight: "1.6",
          }}
        >
          Experience the power of 3D graphics with React Three Fiber and Drei
        </p>
      </div>
    </div>
  );
}
