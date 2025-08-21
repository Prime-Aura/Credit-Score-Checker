import { User } from '@/models';
import { initializeModels } from '@/models';

export const seedDemoUser = async () => {
  try {
    await initializeModels();
    
    // Check if demo user already exists
    const existingUser = await User.findOne({
      where: {
        email: 'demo@example.com',
      },
    });

    if (existingUser) {
      console.log('Demo user already exists');
      return existingUser;
    }

    // Create demo user
    const demoUser = await User.create({
      name: 'Demo User',
      nid: 'DEMO123456',
      email: 'demo@example.com',
      phone: '+1234567890',
      password: 'demo123', // In mock implementation, this is stored as-is
    });

    console.log('Demo user created successfully:', demoUser.email);
    return demoUser;
  } catch (error) {
    console.error('Error seeding demo user:', error);
    throw error;
  }
};
