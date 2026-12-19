/** A username and password pair typed into the login form. */
export interface User {
  readonly username: string;
  readonly password: string;
}

/**
 * Demo users published on the saucedemo.com login page.
 *
 * The password is read from the SAUCE_PASSWORD environment variable when it exists.
 * This is how you would handle real secrets: keep them out of the code and inject them
 * (for example with GitHub Actions secrets). For this public demo site we fall back
 * to the published password so the project works straight away.
 *
 * We use `||` rather than `??` on purpose: when the GitHub secret is not set,
 * GitHub Actions passes an empty string, and `||` treats that as "missing" too.
 */
const PASSWORD = process.env.SAUCE_PASSWORD || 'secret_sauce';

// `satisfies` checks every entry is a valid `User` while keeping the exact keys,
// so a typo such as `users.standrad` is caught by the type checker.
export const users = {
  standard: { username: 'standard_user', password: PASSWORD },
  lockedOut: { username: 'locked_out_user', password: PASSWORD },
  problem: { username: 'problem_user', password: PASSWORD },
  performanceGlitch: { username: 'performance_glitch_user', password: PASSWORD },
  error: { username: 'error_user', password: PASSWORD },
  visual: { username: 'visual_user', password: PASSWORD },
  invalid: { username: 'not_a_real_user', password: 'wrong_password' },
} as const satisfies Record<string, User>;

/** Error messages shown on the login page, exactly as the site writes them. */
export const loginErrors = {
  usernameRequired: 'Epic sadface: Username is required',
  passwordRequired: 'Epic sadface: Password is required',
  lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
  noMatch: 'Epic sadface: Username and password do not match any user in this service',
  inventoryAccessDenied:
    "Epic sadface: You can only access '/inventory.html' when you are logged in.",
} as const;
