// Shared by the application pool and the one-off database initialization script.
function getConnectionOptions(env = process.env) {
  return {
    host: env.DB_HOST || '127.0.0.1',
    port: Number(env.DB_PORT || 3306),
    user: env.DB_USER || 'root',
    password: env.DB_PASSWORD || '',
    database: env.DB_NAME || 'yuecheng',
    charset: 'utf8mb4',
    ...(env.DB_SSL === 'true'
      ? { ssl: { rejectUnauthorized: true, verifyIdentity: true } }
      : {})
  };
}

module.exports = { getConnectionOptions };
