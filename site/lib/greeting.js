// Pure logic lives here so it can be unit tested without a browser.
export function greet(name) {
  const clean = String(name ?? "").trim();
  return clean ? `Hello, ${clean}!` : "Hello, Mile High AI Labs!";
}
