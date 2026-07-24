const express = require('express');
const { body } = require('express-validator');
const {
  getPages,
  getPageById,
  createPage,
  updatePage,
  deletePage,
} = require('../controllers/pageController');
const { protect } = require('../middleware/authMiddleware');
const validate = require('../middleware/validate');

const router = express.Router();

const pageValidators = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('slug')
    .trim()
    .notEmpty()
    .withMessage('Slug is required')
    .matches(/^[a-z0-9-]+$/)
    .withMessage('Slug may only contain lowercase letters, numbers and hyphens'),
  body('status').optional().isIn(['draft', 'published']).withMessage('Status must be draft or published'),
  body('blocks').optional().isArray().withMessage('Blocks must be an array'),
  body('blocks.*.type')
    .optional()
    .isIn(['header', 'paragraph', 'list', 'table', 'equation'])
    .withMessage('Invalid block type'),
];

// All routes below require a valid admin JWT
router.use(protect);

router.get('/', getPages);
router.get('/:id', getPageById);
router.post('/', pageValidators, validate, createPage);
router.put('/:id', pageValidators, validate, updatePage);
router.delete('/:id', deletePage);

module.exports = router;
