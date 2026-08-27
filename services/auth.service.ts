import prisma from "@/lib/prisma";
import { hashPassword, comparePassword, signToken } from "@/lib/auth";
import { UserSession } from "@/types";

export class AuthService {
  /**
   * Register a new user with secure password hash
   */
  static async signup(name: string, email: string, password: string): Promise<{ user: UserSession; token: string }> {
    const normalizedEmail = email.trim().toLowerCase();

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (existingUser) {
      const error: any = new Error("An account with this email already exists");
      error.statusCode = 409;
      throw error;
    }

    // Hash password with bcrypt
    const passwordHash = await hashPassword(password);

    // Create user in database
    const user = await prisma.user.create({
      data: {
        name: name.trim(),
        email: normalizedEmail,
        passwordHash,
        role: "user",
      },
    });

    const sessionUser: UserSession = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };

    const token = await signToken(sessionUser);

    return { user: sessionUser, token };
  }

  /**
   * Authenticate user credentials and return JWT
   */
  static async login(email: string, password: string): Promise<{ user: UserSession; token: string }> {
    const normalizedEmail = email.trim().toLowerCase();

    const user = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (!user) {
      const error: any = new Error("Invalid email or password");
      error.statusCode = 401;
      throw error;
    }

    // Verify password with bcrypt
    const isMatch = await comparePassword(password, user.passwordHash);
    if (!isMatch) {
      const error: any = new Error("Invalid email or password");
      error.statusCode = 401;
      throw error;
    }

    const sessionUser: UserSession = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };

    const token = await signToken(sessionUser);

    return { user: sessionUser, token };
  }

  /**
   * Get user profile by ID
   */
  static async getUserProfile(id: string) {
    return prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        _count: {
          select: {
            savedColleges: true,
            reviews: true,
          },
        },
      },
    });
  }
}
