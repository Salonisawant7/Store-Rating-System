const { Store } = require("../models");

exports.addStore = async (req, res) => {

    try {

        const store = await Store.create(req.body);

        res.status(201).json({
            message: "Store Added Successfully",
            store
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });

    }

};

exports.getStores = async (req, res) => {

    try {

        const stores = await Store.findAll();

        res.json(stores);

    } catch (error) {

        res.status(500).json({
            message: "Server Error"
        });

    }

};