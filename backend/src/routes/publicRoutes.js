const express = require('express');
const { getPublicPageBySlug, getPublicPages } = require('../controllers/pageController');

const router = express.Router();

router.get('/pages', getPublicPages);
router.get('/pages/:slug', getPublicPageBySlug);

module.exports = router;
