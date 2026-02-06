export const errorMiddleware = (error, req, res, next) => {
  const status = error.status || 400;
  res.status(status).json({ message: error.message || "Something went wrong." });
};
