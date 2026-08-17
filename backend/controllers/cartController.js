import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

export const getCart = async (req, res) => {
    let cart = await Cart.findOne({ user: req.user._id }).populate('items.product', 'name price stock');

    if (!cart) {
        cart = await Cart.create({ user: req.user._id, items: [] });
    }
    res.json(cart);
}

export const addToCart = async (req, res) => {
    const { productId, quantity } = req.body;
    const product = await Product.findById(productId);
    if (!product) {
        return res.status(404).json({message: 'Product not found'});
    }

    let cart = await Cart.findOne({user:req.user._id});
    if (!cart) {
        cart = new Cart({user: req.user._id, items: [] });
    }

    const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);
    const currentQty = itemIndex > -1 ? cart.items[itemIndex].quantity :0;

    if (currentQty + quantity > stock)
    {
        return res.status(400),json({message:`Cannot add. Total requested(${currentQty + quantity}) exceeds stock(${product.stock})` });
    }
    
    if (itemIndex > -1)
    {
        cart.items[itemIndex].quantity += quantity;
    }
    else {
        cart.items.push({product: productId, quantity});
    }

    await cart.save();
    res.json(cart);
}

export const removeFromCart = async (req, res) => {
    const {productId} = req.params;
    let cart = await Cart.findOne({user: req.user._id});
    if (!cart) {
        return res.status(404).json({message: 'Cart not found'});
    }
    cart.items = cart.items.filter(item => item.product.toString() !== productId);
    await cart.save();
    res.json(cart);
}

export const removeFromCart = async (req, res) => {
    const { productId } = req.params;
    let cart = await Cart.findOne({ user: req.user._id});
    if(!cart) return res.status(404).json({message:'Cart not found'});

    cart.items = cart.items.filter(item => item.product.toString() !== productId);
    await cart.save();
    res.json(cart);
}