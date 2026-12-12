import Color from "../models/Color.js";

//22/09/2026 {time:  PM}💥
import axios from "axios";

export const downloadColorImage = async (req, res) => {
  try {
    const { id } = req.params;

    const palette = await Color.findOne({
      _id: id,
      user: req.user.id,
    });

    if (!palette) {
      return res.status(404).json({
        success: false,
        message: "Palette not found",
      });
    }

    if (!palette.image) {
      return res.status(404).json({
        success: false,
        message: "Image not found",
      });
    }

    const response = await axios.get(palette.image, {
      responseType: "arraybuffer",
    });

    res.setHeader(
      "Content-Type",
      response.headers["content-type"] || "image/jpeg"
    );

    res.setHeader(
      "Content-Disposition",
      `attachment; filename="color-palette-${palette._id}.jpg"`
    );

    return res.send(response.data);
  } catch (error) {
    console.error("DOWNLOAD IMAGE ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to download image",
    });
  }
};

// Save Palette

//07/08/2026 {time:  PM}
export const savePalette = async (req, res) => {
  try {
    const { colors, dominantColor, title, image } = req.body;

    if (!Array.isArray(colors) || colors.length === 0 || colors.length > 20) {
      return res.status(400).json({
        success: false,
        message: "Colors must be an array containing 1 to 20 colors",
      });
    }

    const isValidHex = (color) =>
      typeof color === "string" && /^#([0-9A-Fa-f]{6})$/.test(color);

    if (!colors.every(isValidHex)) {
      return res.status(400).json({
        success: false,
        message: "Invalid color format. Use HEX colors like #FF0000",
      });
    }

    if (!isValidHex(dominantColor)) {
      return res.status(400).json({
        success: false,
        message: "Invalid dominant color",
      });
    }

    if (typeof title !== "string" || title.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: "Palette title is required",
      });
    }

    if (title.trim().length > 100) {
      return res.status(400).json({
        success: false,
        message: "Palette title must be under 100 characters",
      });
    }

    if (typeof image !== "string" || image.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: "Image URL is required",
      });
    }

    const palette = await Color.create({
      user: req.user.id,
      colors,
      dominantColor,
      title: title.trim(),
      image,
    });

    return res.status(201).json({
      success: true,
      palette,
    });
  } catch (error) {
    console.error("SAVE PALETTE ERROR:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to save palette",
    });
  }
};

// export const savePalette = async (req, res) => {
//   try {
//     const { colors, dominantColor, title, image } = req.body;

//     const palette = await Color.create({
//       user: req.user.id,
//       colors,
//       dominantColor,
//       title,
//       image,
//     });

//     res.status(201).json({
//       success: true,
//       palette,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// 14/07/2026
// 12/12/2026
export const toggleFavorite = async (req, res) => {
  try {
    const palette = await Color.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!palette) {
      return res.status(404).json({
        success: false,
        message: "Palette not found",
      });
    }

    palette.favorite = !palette.favorite;

    await palette.save();

    return res.status(200).json({
      success: true,
      favorite: palette.favorite,
    });
  } catch (error) {
    console.error("TOGGLE FAVORITE ERROR:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to update favorite",
    });
  }
};


//12/07/2026

export const updatePalette = async (req, res) => {
  try {
    const { title } = req.body;

    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Valid palette title is required",
      });
    }

    const palette = await Color.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      {
        title: title.trim(),
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!palette) {
      return res.status(404).json({
        success: false,
        message: "Palette not found",
      });
    }

    return res.status(200).json({
      success: true,
      palette,
    });
  } catch (error) {
    console.error("UPDATE PALETTE ERROR:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to update palette",
    });
  }
};


// Get My Palettes
export const getPalettes = async (req, res) => {
  try {
    const palettes = await Color.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      palettes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete My Palette
export const deletePalette = async (req, res) => {
  try {
    const palette = await Color.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!palette) {
      return res.status(404).json({
        success: false,
        message: "Palette Not Found",
      });
    }

    res.json({
      success: true,
      message: "Palette Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
