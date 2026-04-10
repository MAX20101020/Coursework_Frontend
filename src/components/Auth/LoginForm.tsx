import { useState } from "react";

interface LoginFormProps {
  onLogin: (u: string, p: string) => Promise<void>;
  error: string;
}

export const LoginForm = ({ onLogin, error }: LoginFormProps) => {
  const [form, setForm] = useState({ username: "", password: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(form.username, form.password);
  };

  return (
    <div className="card">
      <h2>Вхід</h2>
      <form onSubmit={handleSubmit}>
        <div className="field">
          <label>Ім'я користувача (Email)</label>
          <input
            type="text"
            placeholder="email@example.com"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
          />
        </div>
        <div className="field">
          <label>Пароль</label>
          <input
            type="password"
            placeholder="••••••••"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </div>
        {error && <div className="error">{error}</div>}
        <button type="submit" className="primary-btn w100">
          Увійти
        </button>
      </form>
    </div>
  );
};