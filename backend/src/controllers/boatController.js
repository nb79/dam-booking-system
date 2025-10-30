const Boat = require('../models/Boat');
const User = require('../models/User');
const { validationResult } = require('express-validator');
const path = require('path');
const fs = require('fs').promises;

// Get user's boats
const getUserBoats = async (req, res) => {
  try {
    const boats = await Boat.findByOwner(req.user.id);
    
    res.status(200).json({
      success: true,
      count: boats.length,
      data: boats
    });
  } catch (error) {
    console.error('Get user boats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching boats'
    });
  }
};

// Get single boat
const getBoat = async (req, res) => {
  try {
    const boat = await Boat.findById(req.params.id).populate('owner', 'firstName lastName email');
    
    if (!boat) {
      return res.status(404).json({
        success: false,
        message: 'Boat not found'
      });
    }

    // Check if user owns the boat or is admin
    if (boat.owner._id.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    res.status(200).json({
      success: true,
      data: boat
    });
  } catch (error) {
    console.error('Get boat error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching boat'
    });
  }
};

// Create boat
const createBoat = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    // Check if registration number already exists
    const existingBoat = await Boat.findOne({ 
      registrationNumber: req.body.registrationNumber.toUpperCase() 
    });
    
    if (existingBoat) {
      return res.status(409).json({
        success: false,
        message: 'A boat with this registration number already exists'
      });
    }

    // Create boat
    const boatData = {
      ...req.body,
      owner: req.user.id,
      registrationNumber: req.body.registrationNumber.toUpperCase()
    };

    const boat = await Boat.create(boatData);
    await boat.populate('owner', 'firstName lastName email');

    res.status(201).json({
      success: true,
      message: 'Boat registered successfully',
      data: boat
    });
  } catch (error) {
    console.error('Create boat error:', error);
    
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: messages
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error while creating boat'
    });
  }
};

// Update boat
const updateBoat = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const boat = await Boat.findById(req.params.id);
    
    if (!boat) {
      return res.status(404).json({
        success: false,
        message: 'Boat not found'
      });
    }

    // Check ownership
    if (boat.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    // Check if registration number is being changed and if it already exists
    if (req.body.registrationNumber && 
        req.body.registrationNumber.toUpperCase() !== boat.registrationNumber) {
      const existingBoat = await Boat.findOne({ 
        registrationNumber: req.body.registrationNumber.toUpperCase(),
        _id: { $ne: boat._id }
      });
      
      if (existingBoat) {
        return res.status(409).json({
          success: false,
          message: 'A boat with this registration number already exists'
        });
      }
    }

    // Update boat
    const updateData = { ...req.body };
    if (updateData.registrationNumber) {
      updateData.registrationNumber = updateData.registrationNumber.toUpperCase();
    }

    const updatedBoat = await Boat.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).populate('owner', 'firstName lastName email');

    res.status(200).json({
      success: true,
      message: 'Boat updated successfully',
      data: updatedBoat
    });
  } catch (error) {
    console.error('Update boat error:', error);
    
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: messages
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error while updating boat'
    });
  }
};

// Upload boat photos
const uploadBoatPhotos = async (req, res) => {
  try {
    const boat = await Boat.findById(req.params.id);
    
    if (!boat) {
      return res.status(404).json({
        success: false,
        message: 'Boat not found'
      });
    }

    // Check ownership
    if (boat.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No photos uploaded'
      });
    }

    // Process uploaded files
    const newPhotos = req.files.map(file => ({
      filename: file.filename,
      originalName: file.originalname,
      mimetype: file.mimetype,
      size: file.size,
      uploadDate: new Date()
    }));

    boat.photos.push(...newPhotos);
    await boat.save();

    res.status(200).json({
      success: true,
      message: `${newPhotos.length} photo(s) uploaded successfully`,
      data: {
        photos: newPhotos,
        totalPhotos: boat.photos.length
      }
    });
  } catch (error) {
    console.error('Upload photos error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while uploading photos'
    });
  }
};

// Upload boat documents
const uploadBoatDocuments = async (req, res) => {
  try {
    const { category } = req.body;
    
    if (!['registration', 'insurance', 'license'].includes(category)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid document category. Must be registration, insurance, or license'
      });
    }

    const boat = await Boat.findById(req.params.id);
    
    if (!boat) {
      return res.status(404).json({
        success: false,
        message: 'Boat not found'
      });
    }

    // Check ownership
    if (boat.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No documents uploaded'
      });
    }

    // Process uploaded files
    const newDocuments = req.files.map(file => ({
      filename: file.filename,
      originalName: file.originalname,
      mimetype: file.mimetype,
      size: file.size,
      uploadDate: new Date()
    }));

    boat.documents[category].push(...newDocuments);
    await boat.save();

    res.status(200).json({
      success: true,
      message: `${newDocuments.length} ${category} document(s) uploaded successfully`,
      data: {
        documents: newDocuments,
        category,
        totalDocuments: boat.documents[category].length
      }
    });
  } catch (error) {
    console.error('Upload documents error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while uploading documents'
    });
  }
};

// Delete boat photo
const deleteBoatPhoto = async (req, res) => {
  try {
    const { photoId } = req.params;
    
    const boat = await Boat.findById(req.params.id);
    
    if (!boat) {
      return res.status(404).json({
        success: false,
        message: 'Boat not found'
      });
    }

    // Check ownership
    if (boat.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    const photoIndex = boat.photos.findIndex(photo => photo._id.toString() === photoId);
    
    if (photoIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Photo not found'
      });
    }

    // Delete file from storage
    const photo = boat.photos[photoIndex];
    const filePath = path.join(__dirname, '../../uploads/boats/photos', photo.filename);
    
    try {
      await fs.unlink(filePath);
    } catch (fileError) {
      console.error('Error deleting file:', fileError);
      // Continue with database removal even if file deletion fails
    }

    // Remove from database
    boat.photos.splice(photoIndex, 1);
    await boat.save();

    res.status(200).json({
      success: true,
      message: 'Photo deleted successfully'
    });
  } catch (error) {
    console.error('Delete photo error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting photo'
    });
  }
};

// Delete boat document
const deleteBoatDocument = async (req, res) => {
  try {
    const { documentId } = req.params;
    const { category } = req.body;
    
    if (!['registration', 'insurance', 'license'].includes(category)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid document category'
      });
    }

    const boat = await Boat.findById(req.params.id);
    
    if (!boat) {
      return res.status(404).json({
        success: false,
        message: 'Boat not found'
      });
    }

    // Check ownership
    if (boat.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    const documentIndex = boat.documents[category].findIndex(doc => doc._id.toString() === documentId);
    
    if (documentIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Document not found'
      });
    }

    // Delete file from storage
    const document = boat.documents[category][documentIndex];
    const filePath = path.join(__dirname, '../../uploads/boats/documents', document.filename);
    
    try {
      await fs.unlink(filePath);
    } catch (fileError) {
      console.error('Error deleting file:', fileError);
      // Continue with database removal even if file deletion fails
    }

    // Remove from database
    boat.documents[category].splice(documentIndex, 1);
    await boat.save();

    res.status(200).json({
      success: true,
      message: 'Document deleted successfully'
    });
  } catch (error) {
    console.error('Delete document error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting document'
    });
  }
};

// Delete boat
const deleteBoat = async (req, res) => {
  try {
    const boat = await Boat.findById(req.params.id);
    
    if (!boat) {
      return res.status(404).json({
        success: false,
        message: 'Boat not found'
      });
    }

    // Check ownership
    if (boat.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    // Delete all associated files
    try {
      // Delete photos
      for (const photo of boat.photos) {
        const photoPath = path.join(__dirname, '../../uploads/boats/photos', photo.filename);
        try {
          await fs.unlink(photoPath);
        } catch (error) {
          console.error('Error deleting photo file:', error);
        }
      }

      // Delete documents
      for (const category of ['registration', 'insurance', 'license']) {
        for (const doc of boat.documents[category]) {
          const docPath = path.join(__dirname, '../../uploads/boats/documents', doc.filename);
          try {
            await fs.unlink(docPath);
          } catch (error) {
            console.error('Error deleting document file:', error);
          }
        }
      }
    } catch (error) {
      console.error('Error deleting files:', error);
    }

    // Soft delete (set inactive)
    boat.isActive = false;
    await boat.save();

    res.status(200).json({
      success: true,
      message: 'Boat deleted successfully'
    });
  } catch (error) {
    console.error('Delete boat error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting boat'
    });
  }
};

module.exports = {
  getUserBoats,
  getBoat,
  createBoat,
  updateBoat,
  uploadBoatPhotos,
  uploadBoatDocuments,
  deleteBoatPhoto,
  deleteBoatDocument,
  deleteBoat
};