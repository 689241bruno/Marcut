import { UserModel } from "../models/User";
import * as bcrypt from "bcrypt";

export class UserController {
  static async signUp(
    name: string,
    email: string,
    passwordClear: string,
    phone: string,
    role: "client" | "barber" | "admin",
  ) {
    try {
      const saltRounds = 10;
      const hash = await bcrypt.hash(passwordClear, saltRounds);
      const newUser = new UserModel({
        name,
        email,
        password_hash: hash,
        phone,
        role,
      });

      await newUser.save();
      console.log(`Usuario ${name} criado com sucesso! cargo: ${role}`);
      return { success: true, user: newUser };
    } catch (error: any) {
      if (error.code === 11000) {
        const fieldThatDuplicate = Object.keys(error.keyValue)[0];
        if (fieldThatDuplicate === "email") {
          console.log("esse enderço de email ja esta em uso!");
        } else if (fieldThatDuplicate === "phone") {
          console.log("esse numero de telefone já esta sendo ultilizado");
        }
      } else {
        console.log("erro ao criar a conta: ", error.message);
      }
      return { success: false, error: error.menssage };
    }
  }

  static async signIn(email: string, passwordClear: string) {
    try {
      const user = await UserModel.findOne({ email });
      if (!user) {
        console.log("senha ou email inválidos!");
        return { success: false, error: "credenciais inválidas" };
      }

      const isPasswordValid = await bcrypt.compare(
        passwordClear,
        user.password_hash,
      );

      if (!isPasswordValid) {
        console.log("senha ou email inválidos!");
        return { success: false, error: "credenciais inválidas" };
      }

      console.log(`Seja bem vindo ${user.name}!`);
      return { success: true, user };
    } catch (error: any) {
      console.log("erro durante o login:", error.message);
      return { success: false, error: error.menssage };
    }
  }

  static async getAllUsers() {
    try {
      const users = await UserModel.find().select("-password_hash");
      return { success: true, users };
    } catch (error: any) {
      console.log("error ao pegar usuaios", error.message);
      return { success: false, error: error.message };
    }
  }
}
