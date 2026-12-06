
const errorMiddleware = (err, req, res, next) => {
    console.error("Error:", err.message);

    let statusCode = err.statusCode || err.status || 500;
    let message = err.message || "Internal Server Error";

    // Handle Multer file upload errors
    if (err.name === "MulterError") {
        statusCode = err.code === "LIMIT_FILE_SIZE" ? 413 : 400;

        message =
            err.code === "LIMIT_FILE_SIZE"
                ? "File size must not exceed 5 MB."
                : err.message;
    }

    // Handle invalid JSON
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        statusCode = 400;
        message = "Invalid JSON format.";
    }

    return res.status(statusCode).json({
        success: false,
        message
    });
};

module.exports = errorMiddleware;
