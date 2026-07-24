const mongoose = require('mongoose');

// Block-level modular content item.
// "data" shape depends on "type":
//   header:    { text, level }
//   paragraph: { text }
//   list:      { style: 'bullet' | 'number', items: [String] }
//   table:     { headers: [String], rows: [[String]] }
//   equation:  { equation: String, displayMode: Boolean }
const BlockSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['header', 'paragraph', 'list', 'table', 'equation'],
      required: true,
    },
    data: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    order: {
      type: Number,
      required: true,
      default: 0,
    },
  },
  { _id: true }
);

const PageSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'A page title is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[a-z0-9-]+$/, 'Slug may only contain lowercase letters, numbers and hyphens'],
    },
    status: {
      type: String,
      enum: ['draft', 'published'],
      default: 'draft',
    },
    blocks: [BlockSchema],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Page', PageSchema);
