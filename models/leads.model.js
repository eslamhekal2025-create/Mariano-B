import mongoose from "mongoose";

const leadSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
    },

    program: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Program",
    },

    source: {
      type: String,
      enum: ["website", "facebook", "whatsapp", "instgram"],
      default: "website",
    },

    status: {
      type: String,
      enum: ["new", "contacted", "booked", "cancelled"],
      default: "new",
    },
  },
  { timestamps: true }
);

export default const lead=  mongoose.model("Lead", leadSchema);
