const errorMiddleware = async (err, req, res, next) => {
  err.message ||= "A server error occurred. Please try again later.";
  err.statusCode ||= 500;

  const response = {
    success: false,
    message: err.message,
  };

  return res.status(err.statusCode).json(response);
};

export default errorMiddleware;
