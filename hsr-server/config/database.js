import { Sequelize } from 'sequelize';

// Берём переменные из окружения Docker
const sequelize = new Sequelize(
    process.env.DB_NAME || 'hsr_db',
    process.env.DB_USER || 'hsr_user',
    process.env.DB_PASSWORD || '123',
    {
        host: process.env.DB_HOST || 'localhost',
        dialect: 'postgres',
        port: 5432,
        logging: false,
    }
);

export default sequelize;