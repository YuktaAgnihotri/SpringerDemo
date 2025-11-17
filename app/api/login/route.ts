import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    console.log("inside route.ts try")
    const { email, password } = await req.json();
    console.log("email password received")

    const dummyUser = {
      email: "test@example.com",
      passwordHash: await bcrypt.hash("123456", 10),
    };
      console.log("passweord hased")

    if (email !== dummyUser.email) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 400 }
      );
    }

    const isMatch = await bcrypt.compare(password, dummyUser.passwordHash);

    if (!isMatch) {
      return NextResponse.json(
        { message: "Invalid password" },
        { status: 400 }
      );
    }

    const token = jwt.sign({ email }, process.env.JWT_SECRET! || "devsecret", {
      expiresIn: "1h",
    });
console.log("got jwt token")

    const response = NextResponse.json({ message: "Login successful" });

    response.cookies.set("token", token, {
      httpOnly: true,
      secure: true,
      path: "/",
      maxAge: 3600,
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      { message: "Server error", error: String(error) },
      { status: 500 }
    );
  }
}
