import mongoose, { Schema, models, model } from "mongoose";

// Define the structure
const UserSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
}, { timestamps: true });

// Check if the model exists, otherwise create it
const User = models.User || model("User", UserSchema);

export default User;