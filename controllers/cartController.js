import Cart from "../models/cartModel.js";
import Food from "../models/foodModel.js";

const addToCart = async (req, res) => {
    try {
        const { foodId, quantity } = req.body;

        if (!foodId || !quantity) {
            return res.status(400).json({
                message: "Food ID and quantity are required"
            });
        }

        const food = await Food.findById(foodId);

        if (!food) {
            return res.status(404).json({
                message: "Food not found"
            });
        }

        let cart = await Cart.findOne({
            user: req.user._id
        });

        if (!cart) {
            cart = new Cart({
                user: req.user._id,
                items: [
                    {
                        food: foodId,
                        quantity
                    }
                ]
            });
        } else {
            const itemIndex = cart.items.findIndex(
                item => item.food.toString() === foodId
            );

            if (itemIndex > -1) {
                cart.items[itemIndex].quantity += quantity;
            } else {
                cart.items.push({
                    food: foodId,
                    quantity
                });
            }
        }

        await cart.save();

        return res.status(200).json({
            message: "Item added to cart",
            cart
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

const getCart = async (req, res) => {
    try {
        const cart = await Cart.findOne({
            user: req.user._id
        }).populate("items.food");

        if (!cart) {
            return res.status(404).json({
                message: "Cart is empty"
            });
        }

        return res.status(200).json({
            cart
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

const updateCartItem= async(req,res)=>{
    try{
        const { quantity } = req.body;
        const { foodId } = req.params;

        if(!quantity){
            return res.status(400).json({
                message: "Quantity is required"
            });
        }

        const cart =  await Cart.findOne({
            user: req.user._id
        });

        if(!cart){
            return res.status(404).json({
                message:"Cart not found"
            });
        }
        const item = cart.items.find(
            item => item.food.toString() === foodId
        );

        if(!item){
            return res.status(404).json({
                message: "Item not found in cart"
            });
        }

        item.quantity= quantity;

        await cart.save();

        return res.status(200).json({
            message:"Cart updated successfully",
            cart
        });

    } catch(error){
        return res.status(500).json({
            message: error.message
        });
    }
};

const removeCartItem = async (req, res) => {
    try {
       const {foodId} =  req.params;

      const cart = await Cart.findOne({
        user:req.user._id
       });

       if(!cart){
        return res.status(404).json({
            message:"Cart not found"
        });
       }
         cart.items = cart.items.filter(
            items => items.foodId.toString() !==foodId
        );
        await cart.save();

        return res.status(200).json({
            message:"Item removed from cart",
            cart
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

const clearCart = async (req, res) => {
    try {
    const cart = await Cart.findOne({
        user: req.user._id
    });
    if(!cart){
        return res.status(404).json({
            message:"Cart not found"
        });  
    }
    cart.items= [];  

    await cart.save();

    return res.status(200).json({
            message:"Cart cleared successfully",
            cart
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

export {
    addToCart,
    getCart,
    updateCartItem,
    removeCartItem,
    clearCart
};