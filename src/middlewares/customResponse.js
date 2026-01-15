export const customResponse = (req, res, next) => {
  res.sendResponse = (statusCode, message, data = null) => {
    const response = {
      statusCode,
      message,
    };

    // Only include data if it exists and is not empty
    if (data) {
      response.data = data;
    }

    return res.status(statusCode).json(response);
  };

  next();
};
