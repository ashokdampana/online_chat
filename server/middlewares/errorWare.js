
const errorWare = (err, req, res, next) => {

    const message = err.message || 'Internal Server Error';
    const statusCode = err.statusCode || 500;

    console.error(`[Error] ${statusCode}: ${message}`);

    res.status(statusCode).json({
        success: false,
        statusCode,
        message,
    });
};

module.exports = errorWare;
