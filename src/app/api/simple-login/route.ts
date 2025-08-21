import { NextRequest, NextResponse } from 'next/server';
import { generateToken } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    // Simple hardcoded demo user for testing
    if (email === 'demo@example.com' && password === 'demo123') {
      const token = generateToken({
        userId: 1,
        email: 'demo@example.com',
        name: 'Demo User',
      });

      return NextResponse.json({
        message: 'Login successful',
        token,
        user: {
          id: 1,
          name: 'Demo User',
          email: 'demo@example.com',
          phone: '+1234567890',
        },
      });
    }

    return NextResponse.json(
      { error: 'Invalid email or password' },
      { status: 401 }
    );
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
