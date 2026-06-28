class ApiError extends Error {
    constructor(status, message , details = null) {
        super(message);
        this.statusCode = this.statusCode;
        this.details = details;
        this.isOperational = true;

        Error.captureStackTrace(this, this.constructor)
    }
}

export default ApiError