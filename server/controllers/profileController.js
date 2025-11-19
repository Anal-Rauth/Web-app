import Joi from 'joi';
import User from '../models/User.js';

const updateSchema = Joi.object({
  name: Joi.string().min(2),
  password: Joi.string().min(6),
});

export const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (err) {
    next(err);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const { error, value } = updateSchema.validate(req.body, { abortEarly: false });
    if (error) {
      return res.status(400).json({ message: 'Validation error', errors: error.details.map((d) => d.message) });
    }

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (value.name) user.name = value.name;
    if (value.password) user.password = value.password;

    await user.save();

    res.json({ id: user._id, name: user.name, email: user.email, createdAt: user.createdAt });
  } catch (err) {
    next(err);
  }
};
