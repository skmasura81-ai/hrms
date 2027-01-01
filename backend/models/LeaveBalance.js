const mongoose = require("mongoose");

const leaveBalanceSchema = new mongoose.Schema(
    {
        employee: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Employee",
            required: true
        },

        year: {
            type: Number,
            required: true
        },

        casualLeave: {
            type: Number,
            default: 12
        },

        sickLeave: {
            type: Number,
            default: 10
        },

        earnedLeave: {
            type: Number,
            default: 15
        },

        unpaidLeave: {
            type: Number,
            default: 0
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("LeaveBalance", leaveBalanceSchema);