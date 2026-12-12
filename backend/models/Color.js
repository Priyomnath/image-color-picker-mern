import mongoose from "mongoose";

const isValidHex = (color) =>
  typeof color === "string" && /^#([0-9A-Fa-f]{6})$/.test(color);

const colorSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    image: {
      type: String,
      default: "",
      trim: true,
      maxlength: 2048,
    },

    colors: {
      type: [String],
      required: true,
      validate: {
        validator: (colors) =>
          Array.isArray(colors) &&
          colors.length >= 1 &&
          colors.length <= 20 &&
          colors.every(isValidHex),
        message: "Colors must contain 1 to 20 valid HEX colors",
      },
    },

    dominantColor: {
      type: String,
      required: true,
      validate: {
        validator: isValidHex,
        message: "Invalid dominant HEX color",
      },
    },

    title: {
      type: String,
      default: "Untitled Palette",
      trim: true,
      maxlength: 100,
    },

    favorite: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Color", colorSchema);