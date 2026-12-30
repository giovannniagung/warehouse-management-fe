import axios from "axios";
// import Cookies from "js-cookie"; // ✅ Import js-cookie

const apiUrl = import.meta.env.VITE_API_URL ?? "http://localhost:8000/api";

const apiClient = axios.create({
  baseURL: apiUrl,
  withCredentials: true, // ✅ Required for Sanctum authentication
  withXSRFToken: true,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

// ✅ Interceptor to Ensure CSRF Token is Sent
apiClient.interceptors.request.use(async (config) => {
  
  // Ensure CSRF token is fetched before login/register
  if (config.url?.includes("/login") || config.url?.includes("/register")) {
    await axios.get(new URL("/sanctum/csrf-cookie", apiUrl).href, {
        withCredentials: true, // ✅ Must include credentials to receive CSRF cookie
        withXSRFToken: true,
    });
  }

  // ✅ Read CSRF token from cookie and set it in headers
  // const csrfToken = Cookies.get("XSRF-TOKEN");

  // if (csrfToken) {
  //   config.headers["X-XSRF-TOKEN"] = csrfToken;
  // }

  return config;
});

export default apiClient;
