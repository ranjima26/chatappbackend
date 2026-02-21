const users = require("../Model/userModel");
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

// REGISTER CONTROLLER
exports.registerController = async (req, res) => {
    console.log("inside register controller");
    const { username, email, password } = req.body
    console.log(username, email, password);
    try {
        const existingUser = await users.findOne({ email })
        if (existingUser) {
            res.status(401).json("User already existed please login!!")
        } else {
            const encryptedPassword = await bcrypt.hash(password, 10)
            console.log(encryptedPassword);

            const newUser = new users({
                username, email, password: encryptedPassword
            })
            await newUser.save()
            res.status(200).json(newUser)
        }
    } catch (error) {
        res.status(500).json(error)
    }

}

//login
// exports.loginController = async (req, res) => {
//     console.log("inside login controller");
//     const { email, password } = req.body
//     console.log(email, password);
//     try {
//         const existingUser = await users.findOne({ email })
//         if (existingUser) {
//             //here using compare method of bcypt for comparing the hashed user password /consisit of admin password
//             let isUserLoggesin = existingUser.role == "user" ? await bcrypt.compare(password, existingUser.password) : password == existingUser.password
//             if (isUserLoggesin) {
//                 const token = jwt.sign({ email, role: existingUser.role, userId: existingUser._id }, process.env.jwtSecretkey)
//                 res.status(200).json({ user: existingUser, token })
//             } else {
//                 res.status(401).json(`invalid credentials!!`)
//             }
//         } else {
//             res.status(401).json(`User not found..please register`)
//         }

//     } catch (error) {
//         res.status(500).json(error)
//     }


// }




exports.loginController = async (req, res) => {
  console.log("Inside login controller");

  const { email, password } = req.body;

  try {
    // 🔹 Check if user exists
    const existingUser = await users.findOne({ email });

    if (!existingUser) {
      return res.status(401).json({
        message: "User not found. Please register."
      });
    }

    // 🔹 Compare password (for BOTH admin and user)
    const isPasswordCorrect = await bcrypt.compare(
      password,
      existingUser.password
    );

    if (!isPasswordCorrect) {
      return res.status(401).json({
        message: "Invalid credentials!"
      });
    }

    // 🔹 Generate token (include role)
    const token = jwt.sign(
      {
        userId: existingUser._id,
        email: existingUser.email,
        role: existingUser.role
      },
      process.env.jwtSecretkey,
      { expiresIn: "1d" }
    );

    // 🔹 Send safe user data (NO PASSWORD)
    return res.status(200).json({
      user: {
        _id: existingUser._id,
        email: existingUser.email,
        role: existingUser.role
      },
      token
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Server error"
    });
  }
};

