
const errorWare = (err, req, res, next) => {

    const message = err.message || 'Internal Server Error';
    const status = err.status || 500;

    console.error(`[Error] ${status}: ${message}`);

    res.status(status).json({
        success: false,
        status,
        message,
    });
};

module.exports = errorWare;