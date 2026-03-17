class ExpressError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = Number(statusCode);
    }
}

module.exports = ExpressError;
