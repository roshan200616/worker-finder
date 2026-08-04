import express from "express";
import {getHouseOwners, getHouseOwnerById, createHouseOwner,updateHouseOwner,
    deleteHouseOwner,
    createJob,
    updateJob,
    createReview,
    showReviews,
    deleteReview,
    updateReview

} from "../../controller/api/houseOwnerController.js"
import {verifyToken} from "../../controller/middleware/auth.js"
import houseOwnersValidation from "../../validators/houseOwnerValidator.js"
const router = express.Router()

router.get("/",verifyToken, getHouseOwners)
router.get("/:id", verifyToken, getHouseOwnerById)
router.get("/reviews/:id",verifyToken,showReviews)

router.post("/create/review",verifyToken,createReview)
router.post("/", houseOwnersValidation, createHouseOwner)
router.post("/create/job",verifyToken,createJob)

router.put("/:id", verifyToken, houseOwnersValidation, updateHouseOwner)
router.put("/update/job/:id",verifyToken,updateJob)
router.put("/update/review/:id",verifyToken,updateReview)


router.delete("/:id", verifyToken, deleteHouseOwner)
router.delete("/delete/review/:id",verifyToken,deleteReview)    

export default router
