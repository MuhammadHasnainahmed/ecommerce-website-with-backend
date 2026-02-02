// 1. Check karein ke Admin ya Superadmin hai (Products add karne ke liye)
const isAdmin = (req, res, next) => {
    if (req.user && (req.user.role === 'admin' || req.user.role === 'superadmin')) {
        next();
    } else {
        res.status(403).json({ message: "Access Denied: Sirf Admin ijazat rakhta hai." });
    }
};


const isSuperAdmin = (req, res, next) => {
    if (req.user && req.user.role === 'superadmin') {
        next();
    } else {
        res.status(403).json({ message: "Access Denied: Sirf Superadmin hi ye kaam kar sakta hai!" });
    }
};

// Dono ko export karein
module.exports = { isAdmin, isSuperAdmin };