import mongoose, { Schema, model, models } from "mongoose";

// 1. Define the Blueprint (Schema)
const UserSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
    },
    email: {
      type: String,
      unique: true,
      required: [true, "Email is required"],
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
    },
  },
  { 
    // This automatically adds 'createdAt' and 'updatedAt' fields
    timestamps: true 
  }
);

// 2. Export the Model
// In Next.js, the server restarts frequently during development. 
// 'models.User' checks if the model already exists so we don't define it twice.
const User = models.User || model("User", UserSchema);

export default User;