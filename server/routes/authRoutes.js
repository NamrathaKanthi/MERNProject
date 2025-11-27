const router = require('express').Router();
const controller = require('../controllers/authController');
const auth = require('../middleware/auth');

router.post('/login', controller.login);
router.post('/register', controller.register);
router.post('/refresh', controller.refresh);
router.get('/getUsers', auth.verify, controller.getUsers);
router.get('/protected', auth.refresh, (req, res) => {
    res.json({ message: "This is a protected route", user: req.user });
});

module.exports = router;