import jwt from "jsonwebtoken";
import tokenModel from "../models/token-model.js";

class TokenService {

  generateAccessToken(userId) {
    return jwt.sign({userId}, process.env.JWT_ACCESS_SECRET, {
      expiresIn: "15s",
    });
  }

  generateRefreshToken(userId) {
    return jwt.sign({userId}, process.env.JWT_REFRESH_SECRET, {
      expiresIn: "30s",
    });
  }

  validateAccessToken(token) {
    try {
      return jwt.verify(token, process.env.JWT_ACCESS_SECRET)
    } catch (e) {
      return null
    }
  }

  validateRefreshToken(token) {
    try {
      const userData = jwt.verify(token, process.env.JWT_REFRESH_SECRET)
      return userData
    } catch (e) {
      return null
    }
  }

  async saveToken(userId, refreshToken) {
    const tokenData = await tokenModel.findOne({user: userId});
    if (tokenData) {
      tokenData.refreshToken = refreshToken;
      return tokenData.save();
    }
    const token = await tokenModel.create({user: userId, refreshToken});
    return token;
  }

  async removeToken(refreshToken) {
    const tokenData = await tokenModel.deleteOne({refreshToken})
    return tokenData
  }

  async findToken(refreshToken) {
    const tokenData = await tokenModel.findOne({refreshToken})
    return tokenData
  }
}

export default new TokenService();
