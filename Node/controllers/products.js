const getAllProducts = async (req, res) => {
    res.status(200).json({ msg: "I am getting products" });
}; 

module.exports = getAllProducts;

// to export more then once 
// module.exports = { getAllProducts, getAllTestingProducts };