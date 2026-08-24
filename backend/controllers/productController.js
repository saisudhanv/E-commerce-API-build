import Product from '../models/Product.js';

export const getAdvancedProducts = async (req, res) => {
    try {
        const {
            page = 1,
            limit = 20,
            sort = 'createdAt',
            order = 'desc',
            minPrice,
            maxPrice,
            search
        } = req.query;

        // 1. Build dynamic filter query
        const query = {}; 

        // Full text search
        if(search) {
            query.text = { $search: search };
        }

        // Category filter (exact match, case-insensitive handling)
        if(category) {
            query.category = category.toLowerCase();
        }

        // Range filter for price ($gte and $lte operators)
        if (minPrice !== undefined || maxPrice !== undefined) {
            query.price = {};
            if (minPrice !== undefined) query.price.$gte = Number(minPrice);
            if (maxPrice !== undefined) query.price.$lte = Number(maxPrice);
        } 

        // 2. Pagination Calculations
        const pageNum = Math.max(1, parseInt(page, 10));
        const limitNum = Math.max(1, parseInt(limit, 10));
        const skip = (pageNum - 1) * limitNum;

        // 3. Dynamic Sorting
        // Format: { price: -1 } for descending, { price: 1 } for ascending
        const sortOrder = order === 'desc' ? -1 : 1;
        const sortBy = { [sort]: sortOrder };

        // 4. Database Queries (Executed concurrently for efficiency)
        const [products, total] = await Promise.all([
            Product.find(query)
            .sort(sortBy)
            .skip(skip)
            .limit(limitNum)
            .lean(), // converts to plain JS objects for faster execution
            Product.countDocuments(query)
        ]);

        const totalPages = Math.ceil(total / limitNum);

        // 5. Structure Standard Production Response Format
        res.status(200).json({
            success: true,
            data: products,
            pagination: {
                page: pageNum,
                limit: limitNum,
                total,
                pages: totalPages
            }
        });

    } catch (error) {
        res.status(500).json({ success: false, message: error.message});
    }
}