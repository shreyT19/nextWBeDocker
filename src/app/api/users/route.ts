import { NextRequest, NextResponse } from "next/server";

// In-memory storage for demo purposes
// In a real app, this would be a database
const users: User[] = [
  { id: "1", name: "John Doe", email: "john@example.com", age: 30 },
  { id: "2", name: "Jane Smith", email: "jane@example.com", age: 25 },
];

interface User {
  id: string;
  name: string;
  email: string;
  age: number;
}

export async function GET() {
  console.log("GET /api/users - Fetching all users");
  try {
    console.log(`Found ${users.length} users in database`);
    return NextResponse.json({
      success: true,
      data: users,
      message: "Users retrieved successfully",
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch users" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  console.log("POST /api/users - Creating new user");
  try {
    const body: Omit<User, "id"> = await request.json();
    console.log("Request body:", body);

    // Validate required fields
    if (!body.name || !body.email || !body.age) {
      console.log("Validation failed: Missing required fields");
      return NextResponse.json(
        { success: false, error: "Name, email, and age are required" },
        { status: 400 }
      );
    }

    // Check if email already exists
    const existingUser = users.find((user) => user.email === body.email);
    if (existingUser) {
      console.log(`Email ${body.email} already exists`);
      return NextResponse.json(
        { success: false, error: "Email already exists" },
        { status: 409 }
      );
    }

    // Create new user
    const newUser: User = {
      id: Date.now().toString(),
      ...body,
    };

    users.push(newUser);
    console.log(`User created successfully with ID: ${newUser.id}`);

    return NextResponse.json(
      {
        success: true,
        data: newUser,
        message: "User created successfully",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating user:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create user" },
      { status: 500 }
    );
  }
}
