import mongoose, { Schema } from "mongoose";

const InvoxlyReviewSchema = new Schema({
  review: {
    type: String,
    required: true,
  },
}, {timestamps:true});

const InvoxlyReviewModel =
  mongoose.models.InvoxlyReview || mongoose.model("InvoxlyReview", InvoxlyReviewSchema);

export default InvoxlyReviewModel;
  