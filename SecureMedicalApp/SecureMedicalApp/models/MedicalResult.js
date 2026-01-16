const mongoose = require('mongoose');
const CryptoJS = require('crypto-js');

const MedicalResultSchema = new mongoose.Schema({
    patientName: { 
        type: String, 
        required: true 
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    encryptedData: { 
        type: String, 
        required: true 
    },
    testDate: { 
        type: Date, 
        default: Date.now 
    }
});

MedicalResultSchema.methods.setResult = function(realResult) {
    this.encryptedData = CryptoJS.AES.encrypt(realResult, process.env.AES_SECRET).toString();
};

MedicalResultSchema.methods.getResult = function() {
    const bytes = CryptoJS.AES.decrypt(this.encryptedData, process.env.AES_SECRET);
    return bytes.toString(CryptoJS.enc.Utf8);
};

module.exports = mongoose.model('MedicalResult', MedicalResultSchema);