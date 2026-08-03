import express from 'express';
import Registration from '../models/Registration.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const {
      uid,
      name,
      email,
      projectTitle,
      duration,
      productionDate,
      trailerLink,
      fullFilmLink,
      cast,
      producer,
      directorsByte,
      utrNumber,
    } = req.body;

    if (!uid || !name || !projectTitle || !trailerLink || !fullFilmLink || !utrNumber) {
      return res.status(400).json({
        success: false,
        error: 'uid, name, projectTitle, trailerLink, fullFilmLink and utrNumber are required.',
      });
    }

    const payload = {
      uid,
      name,
      email: email || '',
      projectTitle,
      duration: {
        hours: duration?.hours || '00',
        minutes: duration?.minutes || '00',
        seconds: duration?.seconds || '00',
      },
      productionDate: productionDate || '',
      trailerLink,
      fullFilmLink,
      cast: cast || '',
      producer: producer || '',
      directorsByte: directorsByte || '',
      utrNumber: utrNumber.trim(),
    };

    const newEntry = await Registration.create(payload);
    res.status(201).json({ success: true, data: newEntry });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
