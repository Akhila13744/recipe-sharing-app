import { users } from "../../../../lib/db"; 
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";// Importing our local array

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json();

    // 1. Basic Validation
    if (!name || !email || !password) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    // 2. Check if user already exists in our local array
    const userExists = users.find((user) => user.email === email);
    if (userExists) {
      return NextResponse.json(
        { message: "User already exists" },
        { status: 400 }
      );
    }

    // 3. Hash the password (good practice even for mock projects)
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4. Save to our local "database"
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password: hashedPassword,
    };
    
    users.push(newUser);
    
    console.log("Current Users in Memory:", users);

    return NextResponse.json(
      { message: "User registered successfully!" },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { message: "Server Error", error: error.message },
      { status: 500 }
    );
  }
}