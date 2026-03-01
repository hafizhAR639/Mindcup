const { Sequelize, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Booking = sequelize.define(
    'Booking',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      userEmail: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      psychologistId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      psychologist: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      cafeId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      cafe: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      userName: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      consultationPrice: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
      lattePrice: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
      totalPrice: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
      coffeeVoucherCode: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false,
      },
      // Encrypted session notes
      encryptedNotes: {
        type: DataTypes.JSON,
        allowNull: true,
        comment: 'Contains: {encrypted, iv, authTag, algorithm}',
      },
      status: {
        type: DataTypes.ENUM('pending', 'confirmed', 'completed', 'cancelled'),
        defaultValue: 'confirmed',
      },
      bookingDate: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      createdAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      updatedAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: 'bookings',
      timestamps: true,
    }
  );

  return Booking;
};
