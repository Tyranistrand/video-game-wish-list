export class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = this.statusCode === "4" ? "Fail" : "Error";
    this.isOperational = true;
  }
}
