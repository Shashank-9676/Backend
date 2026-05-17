import { Favourite } from "../model/favourite.js";

export const getFavourites = async (req, res) => {
    try {
        const favourites = await Favourite.find({ username: req.user.username }).sort({ createdAt: -1 });
        res.status(200).json(favourites);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export const addFavourite = async (req, res) => {
    const { imdbID, title, poster, description } = req.body;
    try {
        const existing = await Favourite.findOne({ username: req.user.username, imdbID });
        if (existing) {
            return res.status(400).json({ message: "Movie already in favourites" });
        }
        const favourite = new Favourite({ 
            username: req.user.username, 
            imdbID, 
            title, 
            poster, 
            description 
        });
        await favourite.save();
        res.status(201).json({ message: "Added to favourites", favourite });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

export const updateFavourite = async (req, res) => {
    const { id } = req.params;
    const { description } = req.body;
    try {
        const favourite = await Favourite.findOneAndUpdate(
            { _id: id, username: req.user.username },
            { description },
            { new: true }
        );
        if (!favourite) {
            return res.status(404).json({ message: "Favourite not found" });
        }
        res.status(200).json({ message: "Favourite updated", favourite });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

export const removeFavourite = async (req, res) => {
    const { id } = req.params;
    try {
        const favourite = await Favourite.findOneAndDelete({ _id: id, username: req.user.username });
        if (!favourite) {
            return res.status(404).json({ message: "Favourite not found" });
        }
        res.status(200).json({ message: "Removed from favourites" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}
