import { Schema, model } from "mongoose";

const ProductSchema = new Schema(
  {
    category: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: true,
      index: true,
    },

    brand: {
      type: Schema.Types.ObjectId,
      ref: "Brand",
      index: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    // slug: {
    //   type: String,
    //   // required: true,
    //   unique: true,
    //   lowercase: true,
    //   trim: true,
    //   index: true,
    // },

    // sku: {
    //   type: String,
    //   unique: true,
    //   sparse: true,
    //   uppercase: true,
    // },

    shortDescription: {
      type: String,
      trim: true,
    },

    description: {
      type: String,
    },

    thumbnail: {
      type: String,
      required: true,
    },

    image: {
      type: [String],
      default: [],
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    discountPrice: {
      type: Number,
      default: 0,
      min: 0,
    },

    quantity: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },

    weight: {
      type: Number,
      default: 0,
    },

    tags: {
      type: [String],
      default: [],
    },

    // Flexible specifications
    attributes: {
      type: Map,
      of: Schema.Types.Mixed,
      default: {},
    },

    featured: {
      type: Boolean,
      default: false,
    },

    status: {
      type: String,
      enum: ["draft", "published", "out_of_stock"],
      default: "draft",
    },
  },
  {
    timestamps: true,
  }
);

export const Product = model("Product", ProductSchema);