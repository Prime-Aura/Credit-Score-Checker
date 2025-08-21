import { initializeDatabase } from '@/lib/database';
import User from './User';
import CreditReport from './CreditReport';
import Recommendation from './Recommendation';

// Define associations
User.hasMany(CreditReport, { foreignKey: 'userId', as: 'creditReports' });
CreditReport.belongsTo(User, { foreignKey: 'userId', as: 'user' });
CreditReport.hasMany(Recommendation, { foreignKey: 'reportId', as: 'recommendations' });
Recommendation.belongsTo(CreditReport, { foreignKey: 'reportId', as: 'creditReport' });

// Initialize database and sync models
export const initializeModels = async () => {
  try {
    const sequelize = await initializeDatabase();
    
    // Sync all models with database
    await sequelize.sync({ alter: true });
    console.log('Database models initialized and synced successfully.');
  } catch (error) {
    console.error('Unable to initialize models:', error);
    throw error;
  }
};

export { User, CreditReport, Recommendation };
