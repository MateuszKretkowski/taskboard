import { useState, type SubmitEvent } from "react";
import { login, register } from "../api/auth";
import { ErrorMessage } from "./ErrorMessage";
import { readMessage } from "../api/client";
import type { CurrentUserResponse } from "../api/types";

type LoginFormProps = {
  onLoggedIn: (user: CurrentUserResponse) => void;
};

type mode = 'login' | 'register';

export function LoginForm({ onLoggedIn }: LoginFormProps) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [currMode, setCurrMode] = useState<mode>('login');
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setIsSubmitting(true);
        setError(null);
        try {
            const user = currMode === 'login' ? await login(email, password) : await register(email, password);
            onLoggedIn(user);
        }
        catch (error) {
            setError(readMessage(error));
        }
        finally {
            setIsSubmitting(false);
        }
    }

  return (
<form onSubmit={handleSubmit}>
      <h2>{currMode === 'login' ? 'Log in' : 'Create account'}</h2>
      <label>
        E-mail
        <input type="email" value={email} onChange={event => setEmail(event.target.value)} autoComplete="email" required />
      </label>
      <label>
        Password
        <input
          type="password"
          value={password}
          onChange={event => setPassword(event.target.value)}
          autoComplete={currMode === 'login' ? 'current-password' : 'new-password'}
          minLength={currMode === 'register' ? 8 : undefined}
          required
        />
      </label>
      <ErrorMessage message={error} />
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" className="border-neutral-800 bg-neutral-800 text-white enabled:hover:border-neutral-700 enabled:hover:bg-neutral-700" disabled={isSubmitting}>
          {currMode === 'login' ? 'Log in' : 'Sign up'}
        </button>
        <button type="button" onClick={() => setCurrMode(currMode === 'login' ? 'register' : 'login')}>
          {currMode === 'login' ? "I don't have an account" : 'I already have an account'}
        </button>
      </div>
    </form>
  );
}
