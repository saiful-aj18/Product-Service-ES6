import express from 'express';
import productController from '../controllers/product.controller.js';
import validate from '../middlewares/validate.js';
import {createProductSchema} from '../schemas/product.schema.js';



const router = express.Router();


router
    .route("/")
    .post(validate( {body: createProductSchema}) , productController.createProduct)
    .get(productController.getAllProducts)


export default router;