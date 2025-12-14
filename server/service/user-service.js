import UserModel from "../models/user-model.js";
import tokenService from "./token-service.js";
import UserDto from "../dtos/user-dto.js";
import ApiError from "../exceptions/api-error.js";
import bcrypt from "bcrypt";
import {v4 as uuidV4} from "uuid";
import User from "../model/User.js";
import {hash} from "../utils/crypto-utils.js";

class UserService {
  async create(name, email, password) {
    const normalizedEmail = email.trim().toLowerCase();
    const foundUser = await User.findOne({where: {email: normalizedEmail}});
    if (foundUser) throw ApiError.BadRequest(`Пользователь с почтовым адресом ${email} уже существует`);

    const hashPassword = await hash(password);
    const activationLink = uuidV4();

    const createdUser = await User.create({
      name, email: normalizedEmail,
      password: hashPassword,
      activationLink: activationLink
    });
    console.log(`Активация ▶ http://localhost:5000/api/activate/${activationLink}`);

    return new UserDto(createdUser);
  }

  async activate(activationLink) {
    console.log(activationLink)
    const foundUser = await User.findOne({where: {activationLink}});
    if (!foundUser) {
      throw ApiError.BadRequest("Неккоректная ссылка активации");
    }

    await User.update({isActivated: true}, {where: {id: foundUser.id}});
  }

  async login(email, password) {
    const user = await UserModel.findOne({email});
    if (!user) {
      throw ApiError.BadRequest("Пользователь с таким email не был найден");
    }
    const isPassEquals = await bcrypt.compare(password, user.password);
    if (!isPassEquals) {
      throw ApiError.BadRequest("Неверный пароль");
    }
    const userDto = new UserDto(user);
    const tokens = tokenService.generateTokens({...userDto});
    tokenService.saveToken(userDto.id, tokens.refreshToken);
    return {
      ...tokens,
      user: userDto,
    };
  }

  async logout(refreshToken) {
    const token = await tokenService.removeToken(refreshToken);
    return token;
  }

  async refresh(refreshToken) {
    if (!refreshToken) {
      throw ApiError.UnauthorizedError()
    }
    const userData = tokenService.validateRefreshToken(refreshToken)
    const tokenFromDb = await tokenService.findToken(refreshToken)
    if (!userData || !tokenFromDb) {
      throw ApiError.UnauthorizedError()
    }
    const user = await UserModel.findById(userData.id)
    const userDto = new UserDto(user);
    const tokens = tokenService.generateTokens({...userDto});
    tokenService.saveToken(userDto.id, tokens.refreshToken);

    return {
      ...tokens,
      user: userDto,
    };
  }

  async getAllUsers() {
    const users = await UserModel.find()
    return users
  }
}

export default new

UserService();
