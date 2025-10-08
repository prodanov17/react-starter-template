import { axiosPublic } from "../axios";
import type { AuthDto } from "@/types";
import type { LoginCredentials } from "@/contexts/AuthContext";

export const authRepository = {
  login: async (credentials: LoginCredentials): Promise<AuthDto> => {
    const { data } = await axiosPublic.post<AuthDto>(
      "/auth/login",
      credentials,
    );
    return data;
  },
  // You can add logout, register, etc. here
};
