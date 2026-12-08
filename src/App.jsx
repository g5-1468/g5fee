import { Carousel } from "./Carousel";

const imageUrls = [
  "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80",
];

const App = () => {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "32px 16px",
        background: "linear-gradient(135deg, #101820, #263746)",
        color: "#f5f7fa",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <section style={{ width: "100%", maxWidth: "640px", textAlign: "center" }}>
        <h1 style={{ marginBottom: "24px" }}>Luxury SUV Carousel</h1>
        <Carousel images={imageUrls} />
      </section>
    </main>
  );
};

export default App;
