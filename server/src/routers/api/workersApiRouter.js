import express from "express";
// import db file
//import validation file
import workerValidation from "../../validators/workerValidator.js";
//import the controller

import { verifyToken } from "../../controller/middleware/auth.js";
import {getWorkers,getWorkerById,createWorker,updateWorker,deleteWorker,softDelete,getJob,accpetJob
    ,showAccpetedJobs,showReviews
} from "../../controller/api/workersController.js"


const router = express.Router()
router.get("/", verifyToken, getWorkers)
router.get("/jobs",verifyToken ,getJob)
router.get("/:id", verifyToken, getWorkerById)
router.get("/accepted/job/:id",verifyToken,showAccpetedJobs)
router.get("/reviews/:id",verifyToken,showReviews)

router.post("/",workerValidation, createWorker)

router.put("/:id", verifyToken, workerValidation, updateWorker)
router.put("/accept/job/:id",verifyToken,accpetJob)
router.put("/softDelete/:id",verifyToken,softDelete)
router.delete("/:id", verifyToken, deleteWorker)

export default router
