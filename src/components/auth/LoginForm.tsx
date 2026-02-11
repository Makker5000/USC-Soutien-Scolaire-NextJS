"use client";

import * as React from "react";

export type LoginFormValues = {
  email: string;
  password: string;
};

type LoginFormProps = {
  /**
   * Callback optionnel qui recevra les valeurs du formulaire.
   * Idéal pour y brancher plus tard la logique Supabase (signIn, etc.).
   */
  onSubmit?: (values: LoginFormValues) => void | Promise<void>;
  /**
   * Indicateur de chargement (pour futur appel Supabase).
   */
  isLoading?: boolean;
  /**
   * Message d’erreur à afficher (erreur de connexion Supabase, etc.).
   */
  errorMessage?: string;
};

/**
 * Bouton principal réutilisable (style pill orange, texte centré).
 */
const PrimaryButton: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement>
> = ({ className = "", children, ...props }) => {
  return (
    <button
      className={`inline-flex w-full items-center justify-center rounded-full bg-linear-to-r from-orange-400 via-orange-500 to-orange-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-300/70 transition hover:from-orange-500 hover:via-orange-600 hover:to-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 focus-visible:ring-offset-amber-50 disabled:cursor-not-allowed disabled:opacity-70 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

/**
 * Bouton social réutilisable (Google, Apple, Facebook, etc.).
 */
type SocialButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  icon?: React.ReactNode;
  variant?: "filled" | "outline";
};

const SocialButton: React.FC<SocialButtonProps> = ({
  icon,
  children,
  variant = "outline",
  className = "",
  ...props
}) => {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 focus-visible:ring-offset-amber-50 transition";

  const variantClasses =
    variant === "filled"
      ? "bg-white text-orange-900 hover:bg-amber-50 border border-orange-100"
      : "bg-white text-slate-900 hover:bg-slate-50 border border-slate-200";

  return (
    <button
      type="button"
      className={`${baseClasses} ${variantClasses} ${className}`}
      {...props}
    >
      {icon && <span aria-hidden="true">{icon}</span>}
      <span>{children}</span>
    </button>
  );
};

const LoginForm: React.FC<LoginFormProps> = ({
  onSubmit,
  isLoading = false,
  errorMessage,
}) => {
  const [values, setValues] = React.useState<LoginFormValues>({
    email: "",
    password: "",
  });

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ): void => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    event.preventDefault();

    // Aucune logique métier ici : simple délégation.
    if (onSubmit) {
      await onSubmit(values);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
      aria-describedby={errorMessage ? "login-error" : undefined}
    >
      <fieldset className="space-y-4" disabled={isLoading}>
        <legend className="sr-only">Formulaire de connexion</legend>

        {errorMessage && (
          <div
            id="login-error"
            role="alert"
            className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
          >
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-red-100 text-red-600">
              !
            </span>
            <span>{errorMessage}</span>
          </div>
        )}

        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="block text-sm font-semibold text-orange-950"
          >
            Mail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={handleChange}
            className="block w-full rounded-full border border-orange-100 bg-amber-50/60 px-4 py-2.5 text-sm text-orange-950 shadow-inner shadow-orange-100 outline-none placeholder:text-orange-300 focus:border-orange-400 focus:bg-amber-50 focus:ring-2 focus:ring-orange-300"
            placeholder="test@example.com"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="password"
            className="block text-sm font-semibold text-orange-950"
          >
            Mot de Passe
          </label>
          <div className="relative">
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              value={values.password}
              onChange={handleChange}
              className="block w-full rounded-full border border-orange-100 bg-amber-50/60 px-4 py-2.5 pr-10 text-sm text-orange-950 shadow-inner shadow-orange-100 outline-none placeholder:text-orange-300 focus:border-orange-400 focus:bg-amber-50 focus:ring-2 focus:ring-orange-300"
              placeholder="••••••••"
            />
            {/* Icône œil placeholder (non fonctionnelle pour le moment) */}
            <button
              type="button"
              aria-label="Afficher le mot de passe (bientôt disponible)"
              className="pointer-events-none absolute inset-y-0 right-3 inline-flex items-center text-orange-300"
            >
              👁
            </button>
          </div>
        </div>
      </fieldset>

      <div className="space-y-3">
        <PrimaryButton type="submit" disabled={isLoading}>
          {isLoading ? "Connexion en cours..." : "S'identifier"}
        </PrimaryButton>

        {/* Bouton social Google – prêt pour future intégration OAuth Supabase */}
        <SocialButton
          type="button"
          variant="filled"
          className="w-full"
          // onClick={() => { /* Intégration Supabase OAuth plus tard */ }}
        >
          Google
        </SocialButton>

        <div className="flex flex-col gap-2 sm:flex-row">
          <SocialButton className="w-full">
            Apple
          </SocialButton>
          <SocialButton className="w-full">
            Facebook
          </SocialButton>
        </div>
      </div>

      <p className="text-center text-xs text-orange-900/80">
        Pas encore de compte ?{" "}
        <a
          href="#"
          className="font-semibold text-orange-700 underline underline-offset-2 hover:text-orange-800"
        >
          S&apos;inscrire
        </a>
      </p>
    </form>
  );
};

export default LoginForm;