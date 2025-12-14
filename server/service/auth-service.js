import userService from "./user-service.js";
import tokenService from "./token-service.js";

class AuthService {

  async registration(name, email, password) {
    const createdUser = await userService.create(name, email, password);
    const accessToken = await tokenService.generateAccessToken(createdUser.id);
    const refreshToken = await tokenService.generateRefreshToken(createdUser.id);
    return {accessToken, refreshToken};
  }

}

export default new AuthService();
