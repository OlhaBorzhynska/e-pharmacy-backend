import { Router } from "express";
import { getCustomerReviews } from "../controllers/reviewController";

const router = Router();

/**
 * @swagger
 * /api/customer-reviews:
 *   get:
 *     summary: Get customer reviews
 *     description: Returns all customer testimonials.
 *     tags: [Customer Reviews]
 *     responses:
 *       200:
 *         description: Customer reviews retrieved successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 results:
 *                   type: integer
 *                   example: 5
 *                 data:
 *                   type: object
 *                   properties:
 *                     reviews:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/CustomerReview'
 *       500:
 *         description: Server error while fetching customer reviews.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get("/", getCustomerReviews);

export default router;
