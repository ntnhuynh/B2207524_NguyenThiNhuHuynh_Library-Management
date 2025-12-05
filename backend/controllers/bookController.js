const Sach = require('../models/Sach');
const fs = require('fs');
const path = require('path');



const getAllBooks = async (req, res) => {
  try {

    const books = await Sach.find()
      .populate('maNXB')
      .populate('maTacGia');
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const createBook = [
  async (req, res) => {
    try {

      const bookData = {
        maSach: req.body.maSach,
        tenSach: req.body.tenSach,
        maNXB: req.body.maNXB,
        maTacGia: req.body.maTacGia,
        donGia: req.body.donGia,
        soQuyen: req.body.soQuyen,
        namXuatBan: req.body.namXuatBan,
        nguonGoc: req.body.nguonGoc,
        imagePath: req.file ? `uploads/${req.file.filename}` : null
      };
      const book = new Sach(bookData);
 
      await book.save();
      res.status(201).json(book);
    } catch (error) {
      res.status(400).json({ message: error.message });

      console.error('Create book error:', error);
    }
  }
];


const updateBook = [
  async (req, res) => {
    try {

      if (req.file) {
        req.body.imagePath = `uploads/${req.file.filename}`; 
      }

      const book = await Sach.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );
      if (!book) {
        return res.status(404).json({ message: 'Không tìm thấy sách' });
      }
      res.json(book);
    } catch (error) {
      res.status(400).json({ message: error.message });
      console.error('Update book error:', error);
    }
  }
];


const deleteBook = async (req, res) => {
  try {
    const book = await Sach.findByIdAndDelete(req.params.id);
    if (!book) {
      return res.status(404).json({ message: 'Không tìm thấy sách' });
    }
    
    if (book.imagePath) {
      const imagePath = path.join(__dirname, '..', 'uploads', book.imagePath);
      fs.unlink(imagePath, (err) => {
        if (err) {
          console.error('Không thể xóa ảnh:', err.message);
        } else {
          console.log('Đã xóa ảnh:', imagePath);
        }
      });
    }
    res.json({ message: 'Xóa sách thành công' });
  } catch (error) {
    res.status(500).json({ message: error.message });
    console.error('Delete book error:', error);
  }
};


const getBookById = async (req, res) => {
  try {
    const book = await Sach.findById(req.params.id)
      .populate('maNXB')
      .populate('maTacGia');
    if (!book) {
      return res.status(404).json({ message: 'Không tìm thấy sách' });
    }
    res.json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
    console.error('Get book by ID error:', error);
  }
};

module.exports = {
  getAllBooks,
  createBook,
  updateBook,
  deleteBook,
  getBookById
};