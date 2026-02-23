const authService = require("../services/authService");

class AuthController {
  register = async (req, res, next) => {
    try {
      const { name, email, password, phone, address } = req.body;
      const { user, token } = await authService.register({
        name,
        email,
        password,
        phone,
        address,
      });
      res.status(201).json({
        status: "success",
        data: { user, token },
      });
    } catch (error) {
      next(error);
    }
  };

  login = async (req, res, next) => {
    try {
      const { email, password } = req.body;
      const { user, token } = await authService.login(email, password);
      res.status(200).json({
        status: "success",
        data: { user, token },
      });
    } catch (error) {
      next(error);
    }
  };

  getProfile = (req, res) => {
    res.status(200).json({
      status: "success",
      data: { user: req.user },
    });
  };
}

module.exports = new AuthController();
