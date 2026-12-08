import { useNavigate } from "react-router-dom";

const apiUrl =
  "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80";

export default function Home() {
  const navigate = useNavigate();

  function login() {
    navigate("/login");
  }

  return (
    <div className="hf bgi" style={{ backgroundImage: `url(${imgUrl})` }}>
      <nav className="fxc p1">
        <button
          type="button"
          onClick={login}
          className="bg20b1 fsm px2 sh2"
          style={{ color: "silver" }}
        >
          Login
        </button>
      </nav>
    </div>
  );
}