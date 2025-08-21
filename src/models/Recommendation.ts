import { DataTypes, Model } from 'sequelize';
import sequelize from '@/lib/database';
import CreditReport from './CreditReport';

interface RecommendationAttributes {
  id: number;
  reportId: number;
  suggestionText: string;
  priority: 'high' | 'medium' | 'low';
  category: string;
  estimatedImpact: number;
  createdAt?: Date;
  updatedAt?: Date;
}

class Recommendation extends Model<RecommendationAttributes> implements RecommendationAttributes {
  public id!: number;
  public reportId!: number;
  public suggestionText!: string;
  public priority!: 'high' | 'medium' | 'low';
  public category!: string;
  public estimatedImpact!: number;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Recommendation.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    reportId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: CreditReport,
        key: 'id',
      },
    },
    suggestionText: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    priority: {
      type: DataTypes.ENUM('high', 'medium', 'low'),
      allowNull: false,
      defaultValue: 'medium',
    },
    category: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    estimatedImpact: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 0,
        max: 100,
      },
    },
  },
  {
    sequelize,
    tableName: 'recommendations',
  }
);

// Define associations
Recommendation.belongsTo(CreditReport, { foreignKey: 'reportId' });
CreditReport.hasMany(Recommendation, { foreignKey: 'reportId' });

export default Recommendation;
