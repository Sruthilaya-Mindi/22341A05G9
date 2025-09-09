const LOGGING_API_URL = "http://20.244.56.144/evaluation-service/logs";
export const logEvent = async (level, message, data = {}) => {
  try {
    const payload = {level,message,timestamp: new Date().toISOString(),...data, };
    const response = await fetch(LOGGING_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      console.error(`Failed to send log. Status: ${response.status}`);
    }
  } catch (error) {
    console.error("An error occurred while trying to log the event:", error);
  }
};