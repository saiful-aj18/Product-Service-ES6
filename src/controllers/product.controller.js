import productService from "../services/product.service.js";
import sendResponse from '../utils/apiResponse.js'


const productController =  {
    getAllProducts: async (req, res, next) => {
        try {
            const products = await productService.getAllProducts();

            return sendResponse(res, {
                message: 'Products fetched successfully',
                data: products
            })
        } catch (error) {
            return next(error);
        }
    },
    createProduct: async (req, res, next) => {
        try {
        const product = await productService.createProduct(req.body);

        return sendResponse(res, {
            statusCode: 201,
            message: 'Product created successfully',
            data: product,
        });
        } catch (error) {
        return next(error);
        }
    },
}

export default productController