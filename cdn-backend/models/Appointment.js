import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Appointment = sequelize.define('Appointment', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  patientName: { type: DataTypes.STRING, allowNull: false },
  patientPhone: { type: DataTypes.STRING, allowNull: false },
  service: { 
    type: DataTypes.ENUM('depistage', 'traitement', 'psycho-social', 'nutrition'), 
    allowNull: false 
  },
  date: { type: DataTypes.DATEONLY, allowNull: false },
  status: { 
    type: DataTypes.ENUM('pending', 'confirmed', 'cancelled'), 
    defaultValue: 'pending' 
  }
}, { tableName: 'appointments', timestamps: true });

export default Appointment;
