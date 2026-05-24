import { NavLink } from "react-router-dom";

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}
        >首页</NavLink>
      <NavLink to="/analysis" className={({ isActive }) => (isActive ? "active" : "")}
        >解析</NavLink>
      <NavLink to="/recommendation" className={({ isActive }) => (isActive ? "active" : "")}
        >推荐</NavLink>
      <NavLink to="/visual" className={({ isActive }) => (isActive ? "active" : "")}
        >杯身</NavLink>
      <NavLink to="/history" className={({ isActive }) => (isActive ? "active" : "")}
        >记录</NavLink>
    </nav>
  );
}
