import read from './read.js';
import updateProfile from './updateProfile.js';
import updatePassword from './updatePassword.js';
import updateProfilePassword from './updateProfilePassword.js';
const createUserController = (userModel) => {
  let userController = {};

  userController.updateProfile = (req, res) => updateProfile(userModel, req, res);
  userController.updatePassword = (req, res) => updatePassword(userModel, req, res);
  userController.updateProfilePassword = (req, res) => updateProfilePassword(userModel, req, res);

  userController.read = (req, res) => read(userModel, req, res);

  return userController;
};

export default createUserController;
