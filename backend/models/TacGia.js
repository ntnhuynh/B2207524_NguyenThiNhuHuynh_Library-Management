const mongoose = require('mongoose');

const tacGiaSchema = new mongoose.Schema({
  maTacGia: { type: String, required: true, unique: true },
  tenTacGia: { type: String, required: true },
  diaChi: { type: String, required: false },
  soDienThoai: { type: String, required: false }
});

module.exports = mongoose.model('TacGia', tacGiaSchema);
