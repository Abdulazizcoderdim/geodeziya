export class Logger {
  static info(message: string, data?: any) {
    console.log(
      `ℹ️ [INFO] ${new Date().toISOString()} - ${message}`,
      data || ""
    );
  }

  static error(message: string, error?: any) {
    console.error(
      `❌ [ERROR] ${new Date().toISOString()} - ${message}`,
      error || ""
    );
  }

  static success(message: string, data?: any) {
    console.log(
      `✅ [SUCCESS] ${new Date().toISOString()} - ${message}`,
      data || ""
    );
  }

  static warning(message: string, data?: any) {
    console.warn(
      `⚠️ [WARNING] ${new Date().toISOString()} - ${message}`,
      data || ""
    );
  }
}
