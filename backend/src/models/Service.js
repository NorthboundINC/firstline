import mongoose from "mongoose";

const ServiceSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: true,
    },
    companyDescription: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Service = mongoose.model("Service", ServiceSchema)

export default Service;
