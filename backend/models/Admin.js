const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema(
  {
    admin_username: {
      type: String,
      required: [true, 'Please provide a username'],
      unique: true,
      trim: true,
      minlength: 3,
    },
    admin_role: {
      type: String,
      required: true,
      enum: ['SuperAdmin', 'Admin', 'Manager'],
      default: 'Admin',
    },
    password_hash: {
      type: String,
      required: [true, 'Please provide a password'],
      minlength: 6,
      select: false,
    },
  },
  {
    timestamps: {
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    },
  }
);

module.exports = mongoose.model('Admin', adminSchema);
