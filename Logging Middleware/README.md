# Logging Middleware

This is a standalone logging utility for JavaScript applications that sends logs to a remote API.

## Installation

Copy the `logger.js` file into your project.

## Usage

Import the Log function in your JavaScript file:

```javascript
import Log from './logger.js';
```

Call the Log function with the required parameters:

```javascript
Log(stack, level, pkg, message);
```

### Parameters

- `stack`: Must be 'frontend'
- `level`: One of 'debug', 'info', 'warn', 'error', 'fatal'
- `pkg`: One of 'api', 'component', 'hook', 'page', 'state', 'style', 'auth', 'config', 'middleware', 'utils'
- `message`: A non-empty string message

### Example

```javascript
Log('frontend', 'info', 'page', 'Application started');
Log('frontend', 'error', 'api', 'Failed to fetch data');
```

The function validates the inputs and sends a POST request to `http://20.244.56.144/evaluation-service/logs` with the log data. Errors are handled internally and logged to the console.