const db = require("../db.js");
// const db = "";

const getUsers = async (req, res) => {
//   const users = await db.User.findMany();
//   res.status(200).json({ users });
};

const getUserById = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const user = await db.user.findUnique({
//       where: {
//         id: Number(id),
//       },
//     });

//     if(!user) {
//         return res.status(404).json({message: 'User not found'});
//     }

//     res.status(200).json({ user });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
};

const createUser = async (req, res) => {
    // try {
    //     const { name, email, age } = req.body;

    //     if(!name || !email) {
    //         return res.status(400).json({ message: 'Name and email are required'});
    //     }

    //     const user = await db.user.create({
    //         data: {
    //             name,
    //             email,
    //             age,
    //         }
    //     });

    //     res.status(201).json({
    //         message: 'User created successfully',
    //         user
    //     });
    // } catch (error) {
    //     res.status(500).json({ error: error.message });
    // }
}

const updateUser = async (req, res) => {
    // try {
    //     const { id } = req.params;
    //     const { name, email, age } = req.body;

    //     const existingUser = await db.user.findUnique({
    //         where: {
    //             id: Number(id)
    //         }
    //     });

    //     if(!existingUser) {
    //         return res.status(404).json({ message: 'User not found' });
    //     }

    //     const updatedUser = await db.user.update({
    //         where: {
    //             id: Number(id)
    //         },
    //         data: {
    //             ...(name && { name }),
    //             ...(email && { email }),
    //             ...(age!== undefined && { age }),
    //         },
    //     });

    //     res.status(200).json({
    //         message: 'User Updated Successfully',
    //         user: updateUser,
    //     })
    // } catch (error) {
    //     res.status(500).json({ error: error.message });
    // }
}

const deleteUser = async (req, res) => {
    // try {
    //     const { id } = req.params;

    //     const existingUser = await db.user.findUnique({
    //         where: {
    //             id: Number(id)
    //         }
    //     });

    //     if(!existingUser) {
    //         return res.status(404).json({ message: 'User not found' });
    //     }

    //     res.status(200).json({ message: 'User deleted Successfully' });
    // } catch (error) {
        // res.status(500).json({ error: error.message})
    // }
}

module.exports = {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};
