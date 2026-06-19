const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

type FetchOptions = RequestInit & { token?: string };

async function request(path: string, options: FetchOptions = {}) {
  const { token, headers, ...rest } = options;
  const res = await fetch(`${API_URL}${path}`, {
    ...rest,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
  });

  if (!res.ok) {
    const errorBody = await res.json().catch(() => ({}));
    throw new Error(errorBody.detail || `Request failed: ${res.status}`);
  }
  return res.json();
}

export const api = {
  signup: (data: { name: string; email: string; password: string }) =>
    request("/api/auth/signup", { method: "POST", body: JSON.stringify(data) }),

  login: (data: { email: string; password: string }) =>
    request("/api/auth/login", { method: "POST", body: JSON.stringify(data) }),

  me: (token: string) => request("/api/auth/me", { token }),

  getProducts: (params?: { category?: string; is_new?: number; search?: string }) => {
    const query = new URLSearchParams();
    if (params?.category) query.set("category", params.category);
    if (params?.is_new !== undefined) query.set("is_new", String(params.is_new));
    if (params?.search) query.set("search", params.search);
    const qs = query.toString();
    return request(`/api/products${qs ? `?${qs}` : ""}`);
  },

  getProduct: (id: number | string) => request(`/api/products/${id}`),

  getCategories: () => request("/api/products/meta/categories"),

  getCart: (token: string) => request("/api/cart", { token }),

  addToCart: (token: string, data: { product_id: number; size?: string; quantity?: number }) =>
    request("/api/cart", { method: "POST", body: JSON.stringify(data), token }),

  updateCartItem: (token: string, itemId: number, quantity: number) =>
    request(`/api/cart/${itemId}`, { method: "PUT", body: JSON.stringify({ quantity }), token }),

  removeCartItem: (token: string, itemId: number) =>
    request(`/api/cart/${itemId}`, { method: "DELETE", token }),
};

export function formatINR(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
