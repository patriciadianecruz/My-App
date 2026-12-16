const backendUrl = process.env.NEXT_PUBLIC_NEST_API_URL || "http://localhost:3001";

export async function getNestHealth(signal) {
  const response = await fetch(`${backendUrl}/api/health`, { signal });
  if (!response.ok) throw new Error(`NestJS health check failed (${response.status}).`);
  return response.json();
}

export async function registerWithNest(form) {
  const response = await fetch(`${backendUrl}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = Array.isArray(result.message) ? result.message.join(" ") : result.message;
    throw new Error(message || `Signup request failed (${response.status}).`);
  }
  return result;
}

export async function loginWithNest(credentials) {
  const response = await fetch(`${backendUrl}/api/auth/login`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = Array.isArray(result.message) ? result.message.join(" ") : result.message;
    throw new Error(message || `Login request failed (${response.status}).`);
  }
  return result;
}

async function readApiResponse(response, action) {
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = Array.isArray(result.message) ? result.message.join(" ") : result.message;
    throw new Error(message || `${action} failed (${response.status}).`);
  }
  return result;
}

export async function getProfileWithNest(signal) {
  const response = await fetch(`${backendUrl}/api/auth/profile`, {
    credentials: "include",
    cache: "no-store",
    signal,
  });
  return readApiResponse(response, "Loading profile");
}

export async function updateProfileWithNest(profile) {
  const response = await fetch(`${backendUrl}/api/auth/profile`, {
    method: "PATCH",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(profile),
  });
  return readApiResponse(response, "Saving profile");
}

export async function logoutWithNest({ keepalive = false } = {}) {
  const response = await fetch(`${backendUrl}/api/auth/logout`, {
    method: "POST",
    credentials: "include",
    keepalive,
  });
  return readApiResponse(response, "Logging out");
}
