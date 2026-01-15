import Joi from "joi";

const registerSchema = Joi.object({
  name: Joi.string().min(3).max(50).required(),
  email: Joi.string().email().required(),
  phone: Joi.string().pattern(/^[0-9]{10}$/).required(), // Assuming a 10-digit phone number
  password: Joi.string().min(6).max(30).required(),
  confirmPassword: Joi.string().valid(Joi.ref('password')).required(),
}).with('password', 'confirmPassword');

export default registerSchema;