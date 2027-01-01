const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        employeeId: {
            type: String,
            required: true,
            unique: true
        },

        phone: {
            type: String
        },

        address: {
            type: String
        },

        department: {
            type: String
        },

        designation: {
            type: String
        },

        joiningDate: {
            type: Date
        },

        salary: {
            type: Number
        },

        status: {
            type: String,
            enum: ["Active", "Inactive"],
            default: "Active"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Employee", employeeSchema);