const express = require('express');
const { body } = require('express-validator');
const {
  getUserBoats,
  getBoat,
  createBoat,
  updateBoat,
  uploadBoatPhotos,
  uploadBoatDocuments,
  deleteBoatPhoto,
  deleteBoatDocument,
  deleteBoat
} = require('../controllers/boatController');
const { authenticate } = require('../middleware/auth');
const { uploadBoatPhotos: uploadPhotos, uploadBoatDocuments: uploadDocs, handleMulterError } = require('../middleware/upload');

const router = express.Router();

// Validation rules for boat creation
const createBoatValidation = [
  body('boatName')
    .trim()
    .notEmpty()
    .withMessage('Boat name is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Boat name must be between 2 and 100 characters'),
  body('boatType')
    .notEmpty()
    .withMessage('Boat type is required')
    .isIn(['motorboat', 'sailboat', 'yacht', 'pontoon', 'fishing', 'speedboat', 'other'])
    .withMessage('Invalid boat type'),
  body('registrationNumber')
    .trim()
    .notEmpty()
    .withMessage('Registration number is required')
    .isLength({ min: 3, max: 20 })
    .withMessage('Registration number must be between 3 and 20 characters'),
  body('length')
    .isNumeric()
    .withMessage('Length must be a number')
    .isFloat({ min: 1 })
    .withMessage('Length must be greater than 0'),
  body('manufacturer')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Manufacturer name must be less than 100 characters'),
  body('model')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Model name must be less than 100 characters'),
  body('year')
    .optional()
    .isInt({ min: 1900, max: new Date().getFullYear() + 1 })
    .withMessage('Year must be between 1900 and current year'),
  body('engineType')
    .optional()
    .isIn(['inboard', 'outboard', 'sterndrive', 'jet', 'electric', 'sail', 'other'])
    .withMessage('Invalid engine type'),
  body('fuelType')
    .optional()
    .isIn(['gasoline', 'diesel', 'electric', 'hybrid', 'other'])
    .withMessage('Invalid fuel type'),
  body('maxCapacity')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Max capacity must be at least 1'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Description must be less than 1000 characters')
];

// Validation rules for boat updates (same as create but all optional except ID)
const updateBoatValidation = [
  body('boatName')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Boat name must be between 2 and 100 characters'),
  body('boatType')
    .optional()
    .isIn(['motorboat', 'sailboat', 'yacht', 'pontoon', 'fishing', 'speedboat', 'other'])
    .withMessage('Invalid boat type'),
  body('registrationNumber')
    .optional()
    .trim()
    .isLength({ min: 3, max: 20 })
    .withMessage('Registration number must be between 3 and 20 characters'),
  body('length')
    .optional()
    .isNumeric()
    .withMessage('Length must be a number')
    .isFloat({ min: 1 })
    .withMessage('Length must be greater than 0'),
  body('manufacturer')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Manufacturer name must be less than 100 characters'),
  body('model')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Model name must be less than 100 characters'),
  body('year')
    .optional()
    .isInt({ min: 1900, max: new Date().getFullYear() + 1 })
    .withMessage('Year must be between 1900 and current year'),
  body('engineType')
    .optional()
    .isIn(['inboard', 'outboard', 'sterndrive', 'jet', 'electric', 'sail', 'other'])
    .withMessage('Invalid engine type'),
  body('fuelType')
    .optional()
    .isIn(['gasoline', 'diesel', 'electric', 'hybrid', 'other'])
    .withMessage('Invalid fuel type'),
  body('maxCapacity')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Max capacity must be at least 1'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Description must be less than 1000 characters')
];

// All routes require authentication
router.use(authenticate);

// Basic CRUD routes
router.get('/', getUserBoats);
router.get('/:id', getBoat);
router.post('/', createBoatValidation, createBoat);
router.put('/:id', updateBoatValidation, updateBoat);
router.delete('/:id', deleteBoat);

// File upload routes
router.post('/:id/photos', uploadPhotos, handleMulterError, uploadBoatPhotos);
router.post('/:id/documents', uploadDocs, handleMulterError, uploadBoatDocuments);

// File delete routes
router.delete('/:id/photos/:photoId', deleteBoatPhoto);
router.delete('/:id/documents/:documentId', deleteBoatDocument);

module.exports = router;