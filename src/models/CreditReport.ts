import { DataTypes, Model } from 'sequelize';
import sequelize from '@/lib/database';
import User from './User';

interface CreditReportAttributes {
  id: number;
  userId: number;
  rawFilePath: string;
  parsedScore: number;
  parsedData: any;
  consentGiven: boolean;
  consentTimestamp: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

class CreditReport extends Model<CreditReportAttributes> implements CreditReportAttributes {
  public id!: number;
  public userId!: number;
  public rawFilePath!: string;
  public parsedScore!: number;
  public parsedData!: any;
  public consentGiven!: boolean;
  public consentTimestamp!: Date;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

CreditReport.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: User,
        key: 'id',
      },
    },
    rawFilePath: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    parsedScore: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 300,
        max: 850,
      },
    },
    parsedData: {
      type: DataTypes.JSON,
      allowNull: false,
    },
    consentGiven: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    consentTimestamp: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'credit_reports',
  }
);

// Define associations
CreditReport.belongsTo(User, { foreignKey: 'userId' });
User.hasMany(CreditReport, { foreignKey: 'userId' });

export default CreditReport;
