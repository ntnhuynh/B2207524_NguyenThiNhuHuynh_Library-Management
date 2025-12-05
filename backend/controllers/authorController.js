const TacGia = require('../models/TacGia');


const getAllAuthors = async (req, res) => {
  try {
    const authors = await TacGia.find();
    res.json(authors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const createAuthor = async (req, res) => {
  try {
    const author = new TacGia(req.body); 
    await author.save(); 
    res.status(201).json(author);
  } catch (error) {
    console.error('Create author error:', error); 
    res.status(400).json({ message: error.message });
  }
};


const updateAuthor = async (req, res) => {
  try {
    const author = await TacGia.findByIdAndUpdate(
      req.params.id,       
      req.body,            
      { new: true }        
    );

    if (!author) {
      return res.status(404).json({ message: 'Không tìm thấy tác giả' });
    }

    res.json(author);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


const deleteAuthor = async (req, res) => {
  try {
    const author = await TacGia.findByIdAndDelete(req.params.id);

    if (!author) {
      return res.status(404).json({ message: 'Không tìm thấy tác giả' });
    }

    res.json({ message: 'Xóa tác giả thành công' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAuthorById = async (req, res) => {
  try {
    const author = await TacGia.findById(req.params.id);

    if (!author) {
      return res.status(404).json({ message: 'Không tìm thấy tác giả' });
    }

    res.json(author);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllAuthors,
  createAuthor,
  updateAuthor,
  deleteAuthor,
  getAuthorById
};
