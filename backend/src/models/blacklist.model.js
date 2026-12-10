import mongoose from "mongoose";

/**
 * Blacklist Token Schema
 */

const blacklistTokenSchema = new mongoose.Schema(
  {
    token: {
      type: String,
      required: [true, "Token is required"],
    },
  },
  { timestamps: true },
);

const tokenBlacklistModel = mongoose.model("blacklistTokens", blacklistTokenSchema);

export default tokenBlacklistModel;