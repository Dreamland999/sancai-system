export default function VisualPattern() {
  return (
    <div className="visual-pattern">
      <div
        style={{
          height: "100%",
          borderRadius: 18,
          background:
            "radial-gradient(circle at 60% 40%, rgba(255,255,255,0.7), transparent 45%), linear-gradient(160deg, rgba(201,123,90,0.2), rgba(123,143,107,0.2))"
        }}
      />
    </div>
  );
}
