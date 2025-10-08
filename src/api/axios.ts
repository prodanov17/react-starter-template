import axios from "axios";
import type { AuthDto } from "@/types";

const BASE_URL = "http://localhost:8080/v1";

// For public endpoints
export const axiosPublic = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// For private endpoints
export const axiosPrivate = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// Function to refresh the token
const refreshToken = async (token: string): Promise<AuthDto | null> => {
  try {
    const response = await axiosPublic.post("/auth/refresh", {
      refresh_token: token,
    });
    return response.data;
  } catch (error) {
    console.error("Failed to refresh token", error);
    return null;
  }
};

// Interceptor to add the auth token to requests
axiosPrivate.interceptors.request.use(
  (config) => {
    const accessToken = JSON.parse(
      localStorage.getItem("auth") || "{}",
    ).accessToken;
    if (accessToken) {
      config.headers["Authorization"] = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Interceptor to handle expired tokens and retry requests
axiosPrivate.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const authData = JSON.parse(localStorage.getItem("auth") || "{}");

    // Check for 401 and specific error code for token expiration
    if (
      error.response?.status === 401 &&
      error.response?.data?.additionalFields?.error_code ===
        "ERR_TOKEN_EXPIRED" &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      const refreshTokenValue = authData.refreshToken;
      if (!refreshTokenValue) {
        // No refresh token available, logout user
        localStorage.removeItem("auth");
        window.location.href = "/login";
        return Promise.reject(error);
      }

      const newAuthData = await refreshToken(refreshTokenValue);

      if (newAuthData) {
        const newAuthStorage = {
          accessToken: newAuthData.access_token,
          refreshToken: newAuthData.refresh_token,
          user: newAuthData.user,
        };
        localStorage.setItem("auth", JSON.stringify(newAuthStorage));

        axios.defaults.headers.common["Authorization"] =
          `Bearer ${newAuthData.access_token}`;
        originalRequest.headers["Authorization"] =
          `Bearer ${newAuthData.access_token}`;

        // Retry the original request with the new token
        return axiosPrivate(originalRequest);
      } else {
        // Refresh token failed, logout user
        localStorage.removeItem("auth");
        window.location.href = "/login";
        return Promise.reject(error);
      }
    }

    return Promise.reject(error);
  },
);
