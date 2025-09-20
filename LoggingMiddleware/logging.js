import axios from "axios";

const LOG_API = "http://20.244.56.144/evaluation-service/logs";

export async function Log(stack, level, packageName, message) {
  try {
    await axios.post(LOG_API, {
      stack,
      level,
      package: packageName,
      message,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Failed to send log:", error.message);
  }
}
