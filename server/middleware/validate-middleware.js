import ApiError from '../exceptions/api-error.js';

export const validateMiddleware = (schema) => async (req, res, next) => {
  try {
    await schema.validate(req.body, {abortEarly: false});
    next();
  } catch (e) {
    const errors = {};
    e.inner.forEach(err => {
      if (!errors[err.path]) {
        errors[err.path] = err.message;
      }
    });
    next(ApiError.BadRequest('Ошибка валидации', errors));
  }
};