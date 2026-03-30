import express from 'express';

const router = express.Router();

//Getting data for the subject lists with optional search
router.get('/', (req, res) => {
  try {
    
  } catch (error) {
    console.log("Error: get subjects ", error)
    res.status(500).json({error: 'Failed to get subjects'});
  }
});