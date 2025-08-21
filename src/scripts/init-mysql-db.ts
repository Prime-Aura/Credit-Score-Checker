import { Sequelize, DataTypes, Model } from 'sequelize';
import bcrypt from 'bcryptjs';

async function initializeMySQLDatabase() {
  try {
    console.log('🚀 Initializing MySQL database for XAMPP...');
    
    // First, connect without specifying database to create it
    const sequelize = new Sequelize({
      dialect: 'mysql',
      dialectModule: require('mysql2'),
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '3306'),
      username: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      logging: console.log,
    });

    // Test connection
    await sequelize.authenticate();
    console.log('✅ Connected to MySQL server successfully.');

    // Create database if it doesn't exist
    await sequelize.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME || 'credit_score_checker'}`);
    console.log(`✅ Database '${process.env.DB_NAME || 'credit_score_checker'}' created/verified.`);

    // Close connection and reconnect with database specified
    await sequelize.close();

    // Connect to the specific database
    const dbSequelize = new Sequelize({
      dialect: 'mysql',
      dialectModule: require('mysql2'),
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '3306'),
      username: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'credit_score_checker',
      logging: console.log,
      pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
      },
      dialectOptions: {
        supportBigNumbers: true,
        bigNumberStrings: true
      }
    });

    // Test connection to specific database
    await dbSequelize.authenticate();
    console.log('✅ Connected to database successfully.');

    // Define User model
    class User extends Model {
      public id!: number;
      public name!: string;
      public nid!: string;
      public email!: string;
      public phone!: string;
      public passwordHash!: string;
      public readonly createdAt!: Date;
      public readonly updatedAt!: Date;

      public async comparePassword(password: string): Promise<boolean> {
        return bcrypt.compare(password, this.passwordHash);
      }
    }

    User.init(
      {
        id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true,
        },
        name: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        nid: {
          type: DataTypes.STRING,
          allowNull: false,
          unique: true,
        },
        email: {
          type: DataTypes.STRING,
          allowNull: false,
          unique: true,
          validate: {
            isEmail: true,
          },
        },
        phone: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        passwordHash: {
          type: DataTypes.STRING,
          allowNull: false,
        },
      },
      {
        sequelize: dbSequelize,
        tableName: 'users',
      }
    );

    // Define CreditReport model
    class CreditReport extends Model {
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
        sequelize: dbSequelize,
        tableName: 'credit_reports',
      }
    );

    // Define Recommendation model
    class Recommendation extends Model {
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
        sequelize: dbSequelize,
        tableName: 'recommendations',
      }
    );

    // Define associations
    CreditReport.belongsTo(User, { foreignKey: 'userId' });
    User.hasMany(CreditReport, { foreignKey: 'userId' });
    Recommendation.belongsTo(CreditReport, { foreignKey: 'reportId' });
    CreditReport.hasMany(Recommendation, { foreignKey: 'reportId' });

    // Sync all models (creates tables)
    await dbSequelize.sync({ force: true }); // force: true will drop and recreate tables
    console.log('✅ Database tables created successfully.');

    // Create a demo user with hashed password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('demo123', salt);
    
    const demoUser = await User.create({
      name: 'Demo User',
      nid: 'DEMO123456',
      email: 'demo@example.com',
      phone: '+1234567890',
      passwordHash: hashedPassword,
    });

    console.log('✅ Demo user created:', demoUser.email);

    // Create a sample credit report
    const creditReport = await CreditReport.create({
      userId: demoUser.id,
      rawFilePath: '/uploads/demo_report.pdf',
      parsedScore: 750,
      parsedData: {
        score: 750,
        status: 'Good',
        accountsOpen: 5,
        onTimePayments: 95,
        debtUtilization: 25,
        openLoans: [
          { name: 'Credit Card', balance: 2500, limit: 10000 },
          { name: 'Car Loan', balance: 15000, limit: 20000 }
        ]
      },
      consentGiven: true,
      consentTimestamp: new Date(),
    });

    console.log('✅ Sample credit report created');

    // Create sample recommendations
    const recommendations = [
      {
        reportId: creditReport.id,
        suggestionText: 'Pay down your credit card balance to improve your credit utilization ratio.',
        priority: 'high' as const,
        category: 'utilization',
        estimatedImpact: 15,
      },
      {
        reportId: creditReport.id,
        suggestionText: 'Consider opening a new credit account to diversify your credit mix.',
        priority: 'medium' as const,
        category: 'credit_mix',
        estimatedImpact: 10,
      },
      {
        reportId: creditReport.id,
        suggestionText: 'Continue making on-time payments to maintain your excellent payment history.',
        priority: 'low' as const,
        category: 'payment',
        estimatedImpact: 5,
      },
    ];

    for (const rec of recommendations) {
      await Recommendation.create(rec);
    }

    console.log('✅ Sample recommendations created');

    console.log('\n🎉 MySQL Database initialization completed successfully!');
    console.log('📊 Database: credit_score_checker');
    console.log('👤 Demo User: demo@example.com / demo123');
    console.log('🔗 You can now access your application at: http://localhost:3000');
    
    await dbSequelize.close();
  } catch (error) {
    console.error('❌ Database initialization failed:', error);
    process.exit(1);
  }
}

// Run the initialization
initializeMySQLDatabase();
