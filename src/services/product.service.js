import ApiError from "../utils/ApiError.js";
import productRepository from "../repositories/product.repository.js";


const productService = {
    getAllProducts: async () => {
        return productRepository.getAllProducts();
    },
    createProduct: async (productData) => {
        return productRepository.createProduct(productData);
    },
    getProductById: async (productId) => {
        const product = await productRepository.getProductById(productId);

        if (!product) {
            throw new ApiError(404, "Product not found");
        }

        return product;
    },
    updateProduct: async (productId, updateData) => {
        const updatedProduct = await productRepository.updateProduct(productId, updateData);

        if (!updatedProduct) {
            throw new ApiError(404, "Product not found");
        }

        return updatedProduct;
    },
    deleteProduct: async (productId) => {
        const deletedProduct = await productRepository.deleteProduct(productId);

        if (!deletedProduct) {
            throw new ApiError(404, "Product not found");
        }

        return deletedProduct;
    },
};
     

export default productService