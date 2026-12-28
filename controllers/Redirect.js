import { URLs } from "../models/url.js";

export const RedirectURL = async (req, res) => {
  const { shortID } = req.params;
  try {
    const url = await URLs.findOne({ shortID });
    if (!url) {
      return res.status(404).json({ ok: false, message: "Link not found" });
    }
    res.redirect(url.longUrl);
  } catch (err) {
    console.error(err);
    res.status(500).json({ 
        ok: false,
        message: "Server error",err
     });
  }
};
