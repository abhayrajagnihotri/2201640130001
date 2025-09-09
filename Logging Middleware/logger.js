const validLevels = ['debug', 'info', 'warn', 'error', 'fatal'];
const validPackages = ['api', 'component', 'hook', 'page', 'state', 'style', 'auth', 'config', 'middleware', 'utils'];

async function Log(stack, level, pkg, message) {
  // Validation
  if (stack !== 'frontend') {
    throw new Error('Invalid stack: must be "frontend"');
  }
  if (!validLevels.includes(level)) {
    throw new Error(`Invalid level: must be one of ${validLevels.join(', ')}`);
  }
  if (!validPackages.includes(pkg)) {
    throw new Error(`Invalid package: must be one of ${validPackages.join(', ')}`);
  }
  if (typeof message !== 'string' || message.trim() === '') {
    throw new Error('Invalid message: must be a non-empty string');
  }

  try {
    const response = await fetch('http://20.244.56.144/evaluation-service/logs', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer your-auth-token-here'
      },
      body: JSON.stringify({
        stack,
        level,
        pkg,
        message
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    console.log('Log sent successfully:', result);
  } catch (error) {
    console.error('Error sending log:', error);
  }
}

export default Log;