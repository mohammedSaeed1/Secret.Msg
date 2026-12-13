import { User } from "../../database/models/user.model.js";


export const createUrl = async (req, res) => {
  const { profileName } = req.body;
  const user = await User.findOne({ profileName });
  if (user) {
    const URL = `${process.env.DOMAIN}/${user.profileName}`;
    res.status(201).json({ message: "success", URL });
  }
  else {
    res.status(404).json({ message: "user not found !!!!" });
  }

}
export const getUserDataByURL = async (req, res) => {
  const { url } = req.body;
  const [, , , profileName] = url.split("/");
  const userData = await User.findOne({ profileName });
  userData ? res.status(200).json({ message: "success", userData }) :
    res.status(404).json({ message: "user not found !!!" })
}
export const getAllUsers = async (req, res) => {
  const users = await User.find();
  users ? res.status(200).json({ message: "success", users }) :
    res.status(500).json({ message: "Server error happenening !!!" })
}

export const deleteUser = async (req, res) => {
  const { userId } = req.params;
  const user = await User.findById(userId);
  if (!user) return res.status(404).json({ message: "user not found !!!!" });
  await User.findByIdAndDelete(userId);
  res.status(200).json({ message: "user deleted successfully" });
}



