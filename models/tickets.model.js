import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema(
  {
   pnr: String,

airline: String,

executionPlace: String,

customerName: String,

customerType: {
  type: String,
  enum: ["Company", "Client"],
},

adults: Number,
children: Number,
infants: Number,

actualAdultPrice: Number,
clientAdultPrice: Number,

actualChildPrice: Number,
clientChildPrice: Number,

actualInfantPrice: Number,
clientInfantPrice: Number,

totalPassengers: Number,

totalActualPrice: Number,

totalClientPrice: Number,

profit: Number,

commission: Number,

user: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
}
  },
  {
    timestamps: true,
  }
);

export const ticketModel = mongoose.model("Ticket", ticketSchema);