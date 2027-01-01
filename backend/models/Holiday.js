const mongoose = require("mongoose");

const holidaySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },

        date: {
            type: Date,
            required: true
        },

        description: {
            type: String
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Holiday", holidaySchema);