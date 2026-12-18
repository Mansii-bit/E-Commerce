import { Router } from 'express';
import { protect } from '../middleware/authMiddlewares.js';
import { admin } from '../middleware/adminMiddleware.js';
import multer from 'multer';
const upload = multer({ dest: 'uploads/' });
import { getProductById, getProducts,updateProduct,createProduct,deleteProduct } from '../controllers/productController.js';

const productRouter = Router();
//all products
productRouter.route('/').get(getProducts).post(protect,admin, upload.single('image'), createProduct);
//specific product
productRouter.route('/:id').get(getProductById).put(protect,admin,upload.single('image'), updateProduct).delete(protect,admin, deleteProduct);

export default productRouter;
