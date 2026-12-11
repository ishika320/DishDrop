const foodPartnerModel = require('../models/foodpartner.model');
const foodModel = require('../models/food.model');

async function getFoodPartnerById(req, res){
    try {
        const foodPartnerId = req.params.id;

        if (!foodPartnerId.match(/^[a-fA-F0-9]{24}$/)) {
            return res.status(400).json({ message: "Invalid store ID" });
        }

        const foodPartner = await foodPartnerModel.findById(foodPartnerId);

        if(!foodPartner) {
            return res.status(404).json({ message: "Food partner not found"});
        }

        const foodItemsByFoodPartner = await foodModel.find({ foodPartner: foodPartnerId });

        return res.status(200).json({
            message: "Food partner retrieved successfully",
            foodPartner: {
                ...foodPartner.toObject(),
                foodItems: foodItemsByFoodPartner
            }
        });
    } catch (err) {
        console.error("Failed to retrieve food partner:", err);
        return res.status(500).json({ message: "Unable to load store" });
    }
}


module.exports = {
    getFoodPartnerById
};