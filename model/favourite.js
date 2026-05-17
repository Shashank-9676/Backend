import mongoose from 'mongoose';

const favouriteSchema = new mongoose.Schema({
    username: { type: String, required: true },
    imdbID: { type: String, required: true },
    title: { type: String, required: true },
    poster: { type: String },
    description: { type: String },
    createdAt: { type: Date, default: Date.now }
})

export const Favourite = mongoose.model('Favourite', favouriteSchema);
