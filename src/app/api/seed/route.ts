import { NextRequest, NextResponse } from 'next/server';
import { seedDemoUser } from '@/lib/seedDemoUser';

export async function POST(request: NextRequest) {
  try {
    // Only allow seeding in development
    if (process.env.NODE_ENV === 'production') {
      return NextResponse.json(
        { error: 'Seeding is not allowed in production' },
        { status: 403 }
      );
    }

    const demoUser = await seedDemoUser();
    
    return NextResponse.json({
      message: 'Demo user seeded successfully',
      user: {
        email: demoUser.email,
        name: demoUser.name,
      },
    });
  } catch (error) {
    console.error('Seeding error:', error);
    return NextResponse.json(
      { error: 'Failed to seed demo user' },
      { status: 500 }
    );
  }
}
