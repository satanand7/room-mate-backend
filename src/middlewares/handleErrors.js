import logger from "../utils/logger.js";

export const jsonErrorHandler = (err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      message: 'Invalid JSON format',
      error: err.message,
    });
  }

  next(err); // pass to other error handlers if needed
};

// Optional global error handler (for your controller errors too)
export const globalErrorHandler = (err, req, res, next) => {
  logger.error(err.stack || err.message); // ✅ logs error to file
  if (process.env.NODE_ENV === 'production') {
    return res.status(500).json({
      message: 'Something went wrong on the server.',
      error: err.message || 'Internal Server Error',
    });
  } else {
    res.status(500).json({
      message: 'Something went wrong on the server.',
      error: err.message || 'Internal Server Error',
    });
  }

};
