const mongoose = require('mongoose');

const driverSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    vehicle: {
        type: String,
        required: true
    },
    licensePlate: {
        type: String,
        required: true,
        unique: true
    },
    status: {
        type: String,
        enum: ['available', 'busy', 'offline'],
        default: 'available'
    }
});

const routeSchema = new mongoose.Schema({
    startLocation: {
        type: String,
        required: true
    },
    endLocation: {
        type: String,
        required: true
    },
    distance: {
        type: Number,
        required: true
    },
    estimatedTime: {
        type: Number,
        required: true
    }
});

const orderSchema = new mongoose.Schema({
    customerName: {
        type: String,
        required: true
    },
    deliveryAddress: {
        type: String,
        required: true
    },
    orderDate: {
        type: Date,
        default: Date.now
    },
    status: {
        type: String,
        enum: ['pending', 'in transit', 'delivered', 'canceled'],
        default: 'pending'
    },
    driver: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Driver'
    },
    route: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Route'
    }
});

const Driver = mongoose.model('Driver', driverSchema);
const Route = mongoose.model('Route', routeSchema);
const Order = mongoose.model('Order', orderSchema);

module.exports = {
    Driver,
    Route,
    Order
};