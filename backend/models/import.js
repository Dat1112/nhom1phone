import mongoose from "mongoose";

const importSchema = new mongoose.Schema({
  supplier: { type: mongoose.Schema.Types.ObjectId, ref: "Supplier", required: true },
  products: [
    {
      product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
      quantity: { type: Number, required: true },
      importPrice: { type: Number, required: true }
    }
  ],
  importDate: { type: Date, default: Date.now },
  note: { type: String }
});

export default mongoose.model("Import", importSchema);
