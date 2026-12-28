import express from "express" 
import { SaveURL } from "../controllers/SaveURL.js"
import { RedirectURL } from "../controllers/Redirect.js"

const router = express.Router();

router.post("/save", SaveURL);
router.get("/:shortID", RedirectURL);

export default router;