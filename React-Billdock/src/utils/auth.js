import { apiCall } from "./api";

// ✅ Signup
export async function registerUser(name, email, password) {
  return apiCall("/auth/signup", "POST", { name, email, password });
}

// ✅ Login
export async function loginUser(email, password) {
  const res = await apiCall("/auth/login", "POST", { email, password });

  if (res.token) {
    localStorage.setItem("token", res.token);
  }

  return res;
}
