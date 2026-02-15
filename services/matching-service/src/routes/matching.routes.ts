import { Router } from 'express';
import { MatchingController } from '../controllers/matching.controller';

const router = Router();
const matchingController = new MatchingController();

// Find available experts
router.post('/find-experts', matchingController.findExperts);

// Get expert availability
router.get('/experts/:expertId/availability', matchingController.getExpertAvailability);

// Request instant session
router.post('/instant-match', matchingController.instantMatch);

// Get match recommendations
router.get('/recommendations/:userId', matchingController.getRecommendations);

export { router as matchingRoutes };
