import User from "../models/User.js";

const isOwnUser = (req) =>
  req.params.id.toLowerCase() === String(req.user.id).toLowerCase();

// Get logged-in user profile
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.status(200).json({
      message: "Profile fetched successfully",
      user
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// Get user by ID
export const getUserById = async (req, res) => {
  try {
    if (!isOwnUser(req)) {
      return res.status(403).json({
        message: "You can only access your own profile"
      });
    }

    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.status(200).json(user);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// Update user
export const updateUser = async (req, res) => {
  try {
    if (!isOwnUser(req)) {
      return res.status(403).json({
        message: "You can only update your own profile"
      });
    }

    const allowedFields = ["username", "email"];
    const body = req.body ?? {};
    const unsupportedFields = Object.keys(body).filter(
      (field) => !allowedFields.includes(field)
    );

    if (unsupportedFields.length > 0) {
      return res.status(400).json({
        message: "Only username and email can be updated"
      });
    }

    const updates = Object.fromEntries(
      allowedFields
        .filter((field) => Object.prototype.hasOwnProperty.call(body, field))
        .map((field) => [field, body[field]])
    );

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "At least one profile field is required"
      });
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      updates,
      {
        new: true,
        runValidators: true
      }
    ).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.status(200).json({
      message: "User updated successfully",
      user
    });


  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// Delete user
export const deleteUser = async (req, res) => {
  try {
    if (!isOwnUser(req)) {
      return res.status(403).json({
        message: "You can only delete your own account"
      });
    }

    const user = await User.findByIdAndDelete(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.status(200).json({
      message: "User deleted successfully"
    });


  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};