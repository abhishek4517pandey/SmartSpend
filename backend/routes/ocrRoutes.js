import express from "express";
import multer from "multer";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post("/scan-bill", upload.single("bill"), async (req, res) => {
  try {
    const filename = req.file?.originalname || "";

    let category = "Others";
    if (/swiggy|zomato|pizza|burger/i.test(filename)) category = "Food & Dining";
    if (/uber|ola|cab|bus|train/i.test(filename)) category = "Travel & Transport";
    if (/book|stationery|pen|notebook/i.test(filename)) category = "Books & Stationery";

    const amount = 200;

    res.json({
      success: true,
      category,
      amount,
      description: `Scanned bill: ${filename}`
    });
  } catch (err) {
    console.error("Error scanning bill:", err);
    res.status(500).json({ message: "Error scanning bill" });
  }
});

export default router;