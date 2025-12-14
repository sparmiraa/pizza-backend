import userService from "../service/user-service.js";
import authService from "../service/auth-service.js";
import {HttpStatus, TIME_TO_LIVE_REFRESH} from "../constants/httpStatus.js";

class AuthController {

  async registration(req, res, next) {
    try {
      const {name, email, password} = req.body;
      const {accessToken, refreshToken} = await authService.registration(name, email, password);
      res.cookie("refreshToken", refreshToken, {
        maxAge: TIME_TO_LIVE_REFRESH,
        httpOnly: true
      });
      return res.status(HttpStatus.CREATED).json({accessToken});
    } catch (e) {
      next(e);
    }
  }

  async login(req, res, next) {
    try {
      const {email, password} = req.body;
      const userData = await userService.login(email, password);
      res.cookie("refreshToken", userData.refreshToken, {
        maxAge: 30 * 24 * 60 * 60 * 1000,
        httpOnly: true,
      });
      return res.json(userData);
    } catch (e) {
      next(e);
    }
  }

  async logout(req, res, next) {
    try {
      const {refreshToken} = req.cookies;
      const token = await userService.logout(refreshToken);
      res.clearCookie("refreshToken");
      return res.json(token);
    } catch (e) {
      next(e);
    }
  }

  async refresh(req, res, next) {
    try {
      const {refreshToken} = req.cookies;
      const userData = await userService.refresh(refreshToken);
      res.cookie("refreshToken", userData.refreshToken, {
        maxAge: 30 * 24 * 60 * 60 * 1000,
        httpOnly: true,
      });
      return res.json(userData);
    } catch (e) {
      next(e);
    }
  }

}

export default new AuthController();