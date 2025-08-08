import User from "../models/user.model.js";

export async function getAllUser(req, res) {
    try {
    const users = await User.find({}, "-password"); 
    res.status(200).json( {users} );
  } catch (err) {
    res.status(500).json({ message: "Error fetching users", error: err.message });
    }
}

export async function getSearchUser(req, res) {
    try {
    // Get the 'username' query parameter from URL ?username=abc
    const { username } = req.query;

    // Build a filter object. If username exists, search with regex for partial match
    const filter = {};

    if (username) {
        filter.username = { $regex: username, $options: 'i' }; // case-insensitive regex
    }

    // Fetch users matching filter, exclude password field
    const users = await User.find(filter).select("-password");

    res.status(200).json({users});

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}