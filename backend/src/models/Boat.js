const mongoose = require('mongoose');

const boatSchema = new mongoose.Schema({
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  boatName: {
    type: String,
    required: [true, 'Boat name is required'],
    trim: true,
    maxlength: [100, 'Boat name cannot be more than 100 characters']
  },
  boatType: {
    type: String,
    required: [true, 'Boat type is required'],
    enum: ['motorboat', 'sailboat', 'yacht', 'pontoon', 'fishing', 'speedboat', 'other'],
  },
  registrationNumber: {
    type: String,
    required: [true, 'Registration number is required'],
    trim: true,
    unique: true,
    uppercase: true
  },
  length: {
    type: Number,
    required: [true, 'Boat length is required'],
    min: [1, 'Length must be greater than 0']
  },
  manufacturer: {
    type: String,
    trim: true,
    maxlength: [100, 'Manufacturer name cannot be more than 100 characters']
  },
  model: {
    type: String,
    trim: true,
    maxlength: [100, 'Model name cannot be more than 100 characters']
  },
  year: {
    type: Number,
    min: [1900, 'Year must be after 1900'],
    max: [new Date().getFullYear() + 1, 'Year cannot be in the future']
  },
  engineType: {
    type: String,
    enum: ['inboard', 'outboard', 'sterndrive', 'jet', 'electric', 'sail', 'other'],
    default: 'outboard'
  },
  fuelType: {
    type: String,
    enum: ['gasoline', 'diesel', 'electric', 'hybrid', 'other'],
    default: 'gasoline'
  },
  maxCapacity: {
    type: Number,
    min: [1, 'Capacity must be at least 1']
  },
  description: {
    type: String,
    maxlength: [1000, 'Description cannot be more than 1000 characters']
  },
  photos: [{
    filename: String,
    originalName: String,
    mimetype: String,
    size: Number,
    uploadDate: {
      type: Date,
      default: Date.now
    }
  }],
  documents: {
    registration: [{
      filename: String,
      originalName: String,
      mimetype: String,
      size: Number,
      uploadDate: {
        type: Date,
        default: Date.now
      }
    }],
    insurance: [{
      filename: String,
      originalName: String,
      mimetype: String,
      size: Number,
      uploadDate: {
        type: Date,
        default: Date.now
      }
    }],
    license: [{
      filename: String,
      originalName: String,
      mimetype: String,
      size: Number,
      uploadDate: {
        type: Date,
        default: Date.now
      }
    }]
  },
  isActive: {
    type: Boolean,
    default: true
  },
  isVerified: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Index for faster queries
boatSchema.index({ owner: 1 });
boatSchema.index({ registrationNumber: 1 });
boatSchema.index({ boatType: 1 });
boatSchema.index({ isActive: 1 });

// Virtual for full boat identifier
boatSchema.virtual('fullIdentifier').get(function() {
  return `${this.boatName} (${this.registrationNumber})`;
});

// Instance method to check if boat is fully documented
boatSchema.methods.isFullyDocumented = function() {
  return this.documents.registration.length > 0 &&
         this.documents.insurance.length > 0 &&
         this.documents.license.length > 0;
};

// Instance method to get photo count
boatSchema.methods.getPhotoCount = function() {
  return this.photos.length;
};

// Static method to find by owner
boatSchema.statics.findByOwner = function(ownerId) {
  return this.find({ owner: ownerId, isActive: true }).populate('owner', 'firstName lastName email');
};

// Static method to find active boats
boatSchema.statics.findActive = function() {
  return this.find({ isActive: true }).populate('owner', 'firstName lastName email');
};

module.exports = mongoose.model('Boat', boatSchema);