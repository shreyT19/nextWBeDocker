import { NextRequest, NextResponse } from "next/server";

// In-memory storage for demo purposes
// In a real app, this would be a database
let users: User[] = [
  { id: "1", name: "John Doe", email: "john@example.com", age: 30 },
  { id: "2", name: "Jane Smith", email: "jane@example.com", age: 25 },
];

interface User {
  id: string;
  name: string;
  email: string;
  age: number;
}

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  console.log(`GET /api/users/${params.id} - Fetching user by ID`);
  try {
    const user = users.find((u) => u.id === params.id);
    console.log(`Looking for user with ID: ${params.id}`);

    if (!user) {
      console.log(`User with ID ${params.id} not found`);
      return NextResponse.json(
        { success: false, error: "User not found" },
        { status: 404 }
      );
    }

    console.log(`User found: ${user.name} (${user.email})`);
    return NextResponse.json({
      success: true,
      data: user,
      message: "User retrieved successfully",
    });
  } catch (error) {
    console.error(`Error fetching user ${params.id}:`, error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch user" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  console.log(`PUT /api/users/${params.id} - Updating user`);
  try {
    const body: Partial<User> = await request.json();
    console.log(`Update data for user ${params.id}:`, body);

    const userIndex = users.findIndex((u) => u.id === params.id);
    console.log(
      `Looking for user with ID: ${params.id}, found at index: ${userIndex}`
    );

    if (userIndex === -1) {
      console.log(`User with ID ${params.id} not found for update`);
      return NextResponse.json(
        { success: false, error: "User not found" },
        { status: 404 }
      );
    }

    // Check if email already exists (excluding current user)
    if (body.email) {
      const existingUser = users.find(
        (user) => user.email === body.email && user.id !== params.id
      );
      if (existingUser) {
        console.log(`Email ${body.email} already exists, cannot update`);
        return NextResponse.json(
          { success: false, error: "Email already exists" },
          { status: 409 }
        );
      }
    }

    // Update user
    const oldUser = users[userIndex];
    users[userIndex] = { ...users[userIndex], ...body };
    console.log(
      `User ${params.id} updated from:`,
      oldUser,
      "to:",
      users[userIndex]
    );

    return NextResponse.json({
      success: true,
      data: users[userIndex],
      message: "User updated successfully",
    });
  } catch (error) {
    console.error(`Error updating user ${params.id}:`, error);
    return NextResponse.json(
      { success: false, error: "Failed to update user" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  console.log(`DELETE /api/users/${params.id} - Deleting user`);
  try {
    const userIndex = users.findIndex((u) => u.id === params.id);
    console.log(
      `Looking for user with ID: ${params.id}, found at index: ${userIndex}`
    );

    if (userIndex === -1) {
      console.log(`User with ID ${params.id} not found for deletion`);
      return NextResponse.json(
        { success: false, error: "User not found" },
        { status: 404 }
      );
    }

    // Remove user
    const deletedUser = users.splice(userIndex, 1)[0];
    console.log(
      `User deleted successfully: ${deletedUser.name} (${deletedUser.email})`
    );
    console.log(`Remaining users count: ${users.length}`);

    return NextResponse.json({
      success: true,
      data: deletedUser,
      message: "User deleted successfully",
    });
  } catch (error) {
    console.error(`Error deleting user ${params.id}:`, error);
    return NextResponse.json(
      { success: false, error: "Failed to delete user" },
      { status: 500 }
    );
  }
}
