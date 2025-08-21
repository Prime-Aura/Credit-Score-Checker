import { NextRequest, NextResponse } from 'next/server';
import { User } from '@/models';
import { generateToken } from '@/lib/auth';
import { initializeModels } from '@/models';

export async function POST(request: NextRequest) {
  try {
    await initializeModels();
    
    const { name, nid, email, phone, password } = await request.json();

    // Validate required fields
    if (!name || !nid || !email || !phone || !password) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await User.findOne({
      where: {
        email: email.toLowerCase(),
      },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 409 }
      );
    }

    // Create new user
    const user = await User.create({
      name,
      nid,
      email: email.toLowerCase(),
      phone,
      password, // Will be hashed by the model hook
    });

    // Generate JWT token
    const token = generateToken({
      userId: user.id,
      email: user.email,
      name: user.name,
    });

    return NextResponse.json({
      message: 'User registered successfully',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
      },
    });
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
