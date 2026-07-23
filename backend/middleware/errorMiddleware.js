export const notFound = (request, response) => {
  response.status(404).json({ success: false, message: "Route not found", error: request.originalUrl });
};

export const errorHandler = (error, _request, response, _next) => {
  response.status(error.status || 500).json({
    success: false,
    message: error.message || "Server error",
    error: error.message
  });
};

