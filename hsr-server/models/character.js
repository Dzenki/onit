import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Character = sequelize.define('Character', {
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    path: {
        type: DataTypes.ENUM('Destruction', 'Hunt', 'Erudition', 'Harmony', 'Nihility', 'Preservation', 'Abundance', 'Remembrance', 'Elation'),
        allowNull: false,
    },
    element: {
        type: DataTypes.ENUM('Physical', 'Fire', 'Ice', 'Lightning', 'Wind', 'Quantum', 'Imaginary'),
        allowNull: false,
    },
    rarity: {
        type: DataTypes.INTEGER,
        validate: { min: 4, max: 5 },
    },
    }, {
    tableName: 'characters',
    timestamps: true, // добавит createdAt и updatedAt
});

export default Character;