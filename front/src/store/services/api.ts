import axios from "axios";

export interface RegisterDto {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface ServiceResponse<T = any> {
  isSuccess: boolean;
  message: string;
  payload?: T;
}

export const registerUser = async (userData: RegisterDto): Promise<ServiceResponse<string>> => {
  try {
    const response = await axios.post<ServiceResponse<string>>("http://localhost:5000/api/auth/register", userData);
    return response.data;
  } catch (error: any) {
    throw error.response?.data || { message: "Помилка реєстрації" };
  }
};