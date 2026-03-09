import mongoose from "mongoose";

const sellSchema = new mongoose.Schema({
id: String,
price: Number,
listingId: {
        type: mongoose.Schema.Types.ObjectId,
    ref: 'Listing'

},
seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
},
buyer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
},
}, {timestamps: true})

const Sell = mongoose.model("Sell", sellSchema);
export default Sell