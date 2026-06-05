class ExpressError extends Error {
  constructor(message, statusCode) {
    // ✅ CORRECT ORDER
    super(message);
    this.statusCode = statusCode;
  }
}

module.exports = ExpressError;
