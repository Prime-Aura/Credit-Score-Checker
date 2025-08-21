import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  webpack: (config, { isServer }) => {
    // Handle Sequelize module resolution issues
    if (isServer) {
      config.externals = config.externals || [];
      config.externals.push({
        'pg-hstore': 'commonjs pg-hstore',
        'pg': 'commonjs pg',
        'sqlite3': 'commonjs sqlite3',
        'tedious': 'commonjs tedious',
        'mysql2': 'commonjs mysql2'
      });
    }

    // Ignore specific modules that cause issues
    config.resolve.fallback = {
      ...config.resolve.fallback,
      'pg-hstore': false,
      'pg': false,
      'sqlite3': false,
      'tedious': false,
    };

    // Add alias to prevent Sequelize from loading PostgreSQL modules
    config.resolve.alias = {
      ...config.resolve.alias,
      'pg-hstore': false,
      'pg': false,
    };

    // Handle SQLite for Windows
    if (process.platform === 'win32') {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        'fs': false,
        'path': false,
      };
    }

    return config;
  },
  // Disable font optimization to avoid Google Fonts issues
  experimental: {
    optimizePackageImports: ['sequelize']
  },
  // Add transpilePackages to handle Sequelize
  transpilePackages: ['sequelize']
};

export default nextConfig;
