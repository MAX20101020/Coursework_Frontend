import { useState } from "react";

interface RegisterFormProps {
  onRegister: (e: string, p: string) => Promise<void>;
  error: string;
}

export const RegisterForm = ({ onRegister, error }: RegisterFormProps) => {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onRegister(form.email, form.password);
  };

  return (
    <div className="card">
      <h2>Реєстрація</h2>
      <form onSubmit={handleSubmit}>
        <div className="field">
          <label>Email</label>
          <input
            type="email"
            placeholder="email@example.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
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
          Створити акаунт
        </button>
      </form>
    </div>
  );
};