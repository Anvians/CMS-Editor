const Page = require('../models/Page');
const { asyncHandler } = require('../middleware/errorMiddleware');

const normalizeBlocks = (blocks = []) =>
  blocks.map((block, index) => ({
    type: block.type,
    data: block.data,
    order: index,
  }));

// @route GET /api/pages
// Admin listing - returns all pages regardless of status.
const getPages = asyncHandler(async (req, res) => {
  const pages = await Page.find().sort({ updatedAt: -1 }).select('title slug status updatedAt createdAt');
  res.json({ success: true, count: pages.length, pages });
});

// @route GET /api/pages/:id
const getPageById = asyncHandler(async (req, res) => {
  const page = await Page.findById(req.params.id);
  if (!page) return res.status(404).json({ success: false, message: 'Page not found' });
  res.json({ success: true, page });
});

// @route POST /api/pages
const createPage = asyncHandler(async (req, res) => {
  const { title, slug, status, blocks } = req.body;

  const page = await Page.create({
    title,
    slug,
    status: status || 'draft',
    blocks: normalizeBlocks(blocks),
    createdBy: req.admin.id,
  });

  res.status(201).json({ success: true, page });
});

// @route PUT /api/pages/:id
const updatePage = asyncHandler(async (req, res) => {
  const { title, slug, status, blocks } = req.body;

  const page = await Page.findById(req.params.id);
  if (!page) return res.status(404).json({ success: false, message: 'Page not found' });

  if (title !== undefined) page.title = title;
  if (slug !== undefined) page.slug = slug;
  if (status !== undefined) page.status = status;
  if (blocks !== undefined) page.blocks = normalizeBlocks(blocks);

  await page.save();

  res.json({ success: true, page });
});

// @route DELETE /api/pages/:id
const deletePage = asyncHandler(async (req, res) => {
  const page = await Page.findByIdAndDelete(req.params.id);
  if (!page) return res.status(404).json({ success: false, message: 'Page not found' });
  res.json({ success: true, message: 'Page deleted' });
});

// @route GET /api/public/pages/:slug
// Public read - only ever exposes published pages.
const getPublicPageBySlug = asyncHandler(async (req, res) => {
  const page = await Page.findOne({ slug: req.params.slug, status: 'published' });
  if (!page) return res.status(404).json({ success: false, message: 'Page not found' });
  res.json({ success: true, page });
});

// @route GET /api/public/pages
const getPublicPages = asyncHandler(async (req, res) => {
  const pages = await Page.find({ status: 'published' }).sort({ updatedAt: -1 }).select('title slug updatedAt');
  res.json({ success: true, count: pages.length, pages });
});

module.exports = {
  getPages,
  getPageById,
  createPage,
  updatePage,
  deletePage,
  getPublicPageBySlug,
  getPublicPages,
};
