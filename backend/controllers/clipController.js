import Clip from "../models/Clip.js";
import { v4 as uuidv4 } from "uuid"; //for generating rando numbers

//clip banana
export const createClip = async (req, res) => {
  try {
    const { title, type, content, category } = req.body;

    const clip = await Clip.create({
      title,
      type,
      content,
      category,
      userId: req.user._id,
    });

    res.status(201).json({ success: true, clip });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//pure clips dikhana
export const getClips = async (req, res) => {
  try {
    const clips = await Clip.find({ userId: req.user._id }).sort({
      createdAt: -1,
    });
    res.status(200).json({ success: true, clips });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// clip delete karna
export const deleteClip = async (req, res) => {
  try {
    const clip = await Clip.findById(req.params.id);

    if (!clip) {
      return res.status(404).json({ message: "Clip not found" });
    }

    // check karna ke ye clip usi ka hai jo delete kar raha hai
    if (clip.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    await clip.deleteOne();
    res.status(200).json({ success: true, message: "Clip deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// search karna
export const searchClips = async (req, res) => {
  try {
    const { q } = req.query;

    const clips = await Clip.find({
      userId: req.user._id,
      $or: [
        { title: { $regex: q, $options: "i" } },
        { content: { $regex: q, $options: "i" } },
        { category: { $regex: q, $options: "i" } },
      ],
    }).sort({ createdAt: -1 });

    res.status(200).json({ success: true, clips });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// share link banana
export const shareClip = async (req, res) => {
  try {
    const clip = await Clip.findById(req.params.id);

    if (!clip) {
      return res.status(404).json({ message: "Clip not found" });
    }

    // check karo ye clip usi ka hai
    if (clip.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    // agar pehle se shared hai toh unshare karo
    if (clip.isShared) {
      clip.isShared = false;
      clip.shareId = null;
    } else {
      // naya shareId banao
      clip.isShared = true;
      clip.shareId = uuidv4();
    }

    await clip.save();
    res.status(200).json({ success: true, clip });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// public share page — bina login ke
export const getSharedClip = async (req, res) => {
  try {
    const clip = await Clip.findOne({
      shareId: req.params.shareId,
      isShared: true,
    });

    if (!clip) {
      return res.status(404).json({ message: "Shared clip not found" });
    }

    res.status(200).json({ success: true, clip });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
