import Food from "../models/foodModel.js";

// Create Food
const createFood = async (req, res) => {
    try {
        const { name, description, price, image, category } = req.body;

        if (!name || !description || !price || !image || !category) {
            return res.status(400).json({
                message: "Please provide all required fields"
            });
        }

        const food = await Food.create({
            name,
            description,
            price,
            image,
            category
        });

        return res.status(201).json({
            message: "Food created successfully",
            food
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// Get All Foods

const getAllFoods = async (req, res) => {
    try {
        const { page = 1, limit = 5, sort } = req.query;

        const skip = (page - 1) * limit;

        let foods;

        if (sort === "asc") {
            foods = await Food.find()
                .sort({ price: 1 })
                .skip(skip)
                .limit(Number(limit));
        } else if (sort === "desc") {
            foods = await Food.find()
                .sort({ price: -1 })
                .skip(skip)
                .limit(Number(limit));
        } else {
            foods = await Food.find()
                .skip(skip)
                .limit(Number(limit));
        }

        const count = await Food.countDocuments();

        return res.status(200).json({
            success: true,
            page: Number(page),
            limit: Number(limit),
            count,
            foods
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// Get Single Food
const getFoodById = async (req, res) => {
    try {
        const food = await Food.findById(req.params.id);

        if (!food) {
            return res.status(404).json({
                message: "Food not found"
            });
        }

        return res.status(200).json(food);

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// Update Food
const updateFood = async (req, res) => {
    try {
        const food = await Food.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!food) {
            return res.status(404).json({
                message: "Food not found"
            });
        }

        return res.status(200).json({
            message: "Food updated successfully",
            food
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// Delete Food
const deleteFood = async (req, res) => {
    try {
        const food = await Food.findById(req.params.id);

        if (!food) {
            return res.status(404).json({
                message: "Food not found"
            });
        }

        await food.deleteOne();

        return res.status(200).json({
            message: "Food deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

const searchFoods = async (req, res) => {
    try {
        const { keyword } = req.query;

        const foods = await Food.find({
            name: {
                $regex: keyword,
                $options: "i"
            }
        });

        return res.status(200).json({
            foods
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

const filterByCategory = async (req, res) => {
    try {
        const { category } = req.query;

        const foods = await Food.find({
            category: category
        });

        return res.status(200).json({
            foods
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

const addReview = async (req, res) => {
    try {
        const { rating, comment } = req.body;

        const food = await Food.findById(req.params.id);

        if (!food) {
            return res.status(404).json({
                message: "Food not found"
            });
        }

        const alreadyReviewed = food.reviews.find(
            review => review.user.toString() === req.user._id.toString()
        );

        if (alreadyReviewed) {
            return res.status(400).json({
                message: "Food already reviewed"
            });
        }

        const review = {
            user: req.user._id,
            name: req.user.name,
            rating: Number(rating),
            comment
        };

        food.reviews.push(review);

        food.numReviews = food.reviews.length;

        food.rating =
            food.reviews.reduce(
                (acc, item) => acc + item.rating,
                0
            ) / food.reviews.length;

        await food.save();

        return res.status(201).json({
            message: "Review added successfully",
            food
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

export {
    createFood,
    getAllFoods,
    getFoodById,
    updateFood,
    deleteFood,
    searchFoods,
    filterByCategory,
    addReview
};