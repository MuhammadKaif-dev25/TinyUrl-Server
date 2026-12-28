import { URLs } from "../models/url.js";
import { generateShortID } from "../utilities/Keys.js";

export const SaveURL = async (req, res) => {
  const { longUrl } = req.body;
  try {
    const shortID = generateShortID(7);
    const newURL = new URLs({ longUrl: longUrl, shortID: shortID });
    await newURL.save();
    const shortURL = `http://localhost:5050/${shortID}`;
    res.status(200).json({
      ok: true,
      shortURL: shortURL,
    });
  } catch (err) {
    res.status(500).json({
      ok: false,
      err: err,
    });
  }
};
