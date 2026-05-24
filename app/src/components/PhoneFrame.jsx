import BottomNav from "./BottomNav.jsx";

export default function PhoneFrame({ title, subtitle, children, showNav = true }) {
  return (
    <div className="phone-frame">
      {title ? (
        <header>
          <h1 className="page-title">{title}</h1>
          {subtitle ? <p className="page-subtitle">{subtitle}</p> : null}
        </header>
      ) : null}
      <div>{children}</div>
      {showNav ? <BottomNav /> : null}
    </div>
  );
}
