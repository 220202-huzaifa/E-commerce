const ADMIN_EMAIL = "admin@example.com";
const ADMIN_PASSWORD = "admin123@";

export const loginAdmin = (req,res) => {
    const {email, password} = req.body;

if(email == ADMIN_EMAIL && password==ADMIN_PASSWORD) {
    return res.status(200).json({
        message: "Admin login successfull",
        admin: {
            email: ADMIN_EMAIL,
        },
    });
} else {
    return res.status(401).json({message : "Invalid admin credentials"});
 }
};

