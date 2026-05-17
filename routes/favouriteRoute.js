import { Router } from "express";
import { getFavourites, addFavourite, updateFavourite, removeFavourite } from "../controllers/favouriteController.js";
import { authenticate } from "../middleware.js";

const favouriteRoute = Router();

favouriteRoute.get('/', authenticate, getFavourites);
favouriteRoute.post('/', authenticate, addFavourite);
favouriteRoute.put('/:id', authenticate, updateFavourite);
favouriteRoute.delete('/:id', authenticate, removeFavourite);

export default favouriteRoute;
