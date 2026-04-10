import type { AuthState } from "../../types";

interface HeaderProps {
  auth: AuthState;
  setView: (view: any) => void;
  onLogout: () => void;
}

export const Header = ({ auth, setView, onLogout }: HeaderProps) => (
  <header className="header">
    <div className="logo" onClick={() => setView("home")}>
      TechShop
    </div>
    <div className="nav-right">
      {!auth.token ? (
        <div id="guestBlock">
          <button className="link-btn" onClick={() => setView("login")}>
            Увійти
          </button>
          <button className="primary-btn" onClick={() => setView("register")}>
            Реєстрація
          </button>
        </div>
      ) : (
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <span className="user-label">{auth.username || "User"}</span>
          <button className="link-btn" onClick={onLogout}>
            Вийти
          </button>
        </div>
      )}
    </div>
  </header>
);