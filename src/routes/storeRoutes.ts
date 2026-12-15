import { Router } from "express";
import { getStores, getNearestStores } from "../controllers/storeController";

const router = Router();

/**
 * @swagger
 * /api/stores/nearest:
 *   get:
 *     summary: Get nearest pharmacies
 *     description: Returns a list of nearest pharmacies with a configurable limit.
 *     tags: [Stores]
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 9
 *           default: 6
 *         description: Maximum number of nearest pharmacies to return.
 *     responses:
 *       200:
 *         description: Nearest pharmacies retrieved successfully.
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
 *                   example: 6
 *                 data:
 *                   type: object
 *                   properties:
 *                     stores:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/NearestPharmacy'
 *       400:
 *         description: Invalid limit parameter.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Server error while fetching nearest pharmacies.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get("/nearest", getNearestStores);

/**
 * @swagger
 * /api/stores:
 *   get:
 *     summary: Get all stores
 *     description: Returns a list of pharmacies with a configurable limit.
 *     tags: [Stores]
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 20
 *           default: 6
 *         description: Maximum number of stores to return.
 *     responses:
 *       200:
 *         description: Stores retrieved successfully.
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
 *                   example: 6
 *                 data:
 *                   type: object
 *                   properties:
 *                     stores:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Store'
 *       400:
 *         description: Invalid limit parameter.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Server error while fetching stores.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get("/", getStores);

export default router;
