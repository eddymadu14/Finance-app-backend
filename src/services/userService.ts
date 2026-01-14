
import { User, IUser } from '../db/models/User';

export const createUser = async (username: string, email: string, password: string): Promise<IUser> => {
  const user = new User({ username, email, password });
  return user.save();
};

export const findUserByEmail = async (email: string) => User.findOne({ email });
export const findUserById = async (id: string) => User.findById(id);




