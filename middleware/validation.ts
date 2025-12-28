import { body, validationResult, ValidationChain } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

/**
 * Validation rules for contact form submission
 */
export const contactValidationRules = (): ValidationChain[] => {
  return [
    body('firstName')
      .trim()
      .notEmpty()
      .withMessage('First name is required')
      .isLength({ min: 1, max: 100 })
      .withMessage('First name must be between 1 and 100 characters'),
    
    body('lastName')
      .trim()
      .notEmpty()
      .withMessage('Last name is required')
      .isLength({ min: 1, max: 100 })
      .withMessage('Last name must be between 1 and 100 characters'),
    
    body('email')
      .trim()
      .notEmpty()
      .withMessage('Email is required')
      .isEmail()
      .withMessage('Please provide a valid email address')
      .isLength({ max: 255 })
      .withMessage('Email must be less than 255 characters'),
    
    body('inquiryType')
      .optional()
      .isIn(['General Inquiry', 'Project Consultation', 'Career Opportunity'])
      .withMessage('Invalid inquiry type'),
    
    body('message')
      .trim()
      .notEmpty()
      .withMessage('Message is required')
      .isLength({ min: 5, max: 5000 })
      .withMessage('Message must be between 5 and 5000 characters'),
  ];
};

/**
 * Middleware to handle validation errors
 */
export const validate = (req: Request, res: Response, next: NextFunction): void => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    const errorMessages = errors.array().map(error => ({
      field: error.type === 'field' ? error.path : 'unknown',
      message: error.msg,
    }));
    
    // Create a readable error message
    const readableError = errorMessages.map(e => `${e.field}: ${e.message}`).join(', ');
    
    res.status(400).json({
      success: false,
      error: readableError || 'Validation failed',
      errors: errorMessages,
    });
    return;
  }
  
  next();
};

