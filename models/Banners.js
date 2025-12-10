import mongoose from "mongoose"
const {Schema, model, models} = mongoose

const BannersSchema = new Schema({
    title: {type: String, required: true },
    image: {type: String, required: true},
    
    createdAt: {type: Date, default: Date.now}
});

if (models.Banners) {
    delete models.Banners;
}

export default model("Banners", BannersSchema);
