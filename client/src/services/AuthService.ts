import $api from "../http";
import type {AxiosResponse} from "axios";
import type {AuthResponse} from "../models/response/AuthResponse";

export default class AuthService {
    static async login(email: string, password: string): Promise<AxiosResponse<AuthResponse>> {
        return $api.post<AuthResponse>('/login', {email, password})
    }

    static async registration(name: string, email: string, password: string): Promise<AxiosResponse<AuthResponse>> {
        return $api.post<AuthResponse>('/auth/registration', {name, email, password})
    }

    static async logout(): Promise<void> {
        return $api.post('/logout')
    }
}