class ApiError {
  statusCode: number;
  message: string;
  success: boolean;

  constructor(statusCode: number, message = "Something went wrong") {
    this.statusCode = statusCode;
    // this.data = data
    this.message = message;
    this.success = false;
  }
}

export default ApiError;