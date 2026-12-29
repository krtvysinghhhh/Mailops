export const SmtpStatusCodes = {
  OK: '250 2.0.0 OK',
  AUTH_SUCCESS: '235 2.7.0 Authentication successful',
  STARTTLS_READY: '220 2.0.0 Ready to start TLS',
  SERVICE_CLOSING: '221 2.0.0 Service closing transmission channel',
  MAILBOX_UNAVAILABLE: '550 5.1.1 User unknown',
  RELAY_DENIED: '554 5.7.1 Relay access denied'
} as const;
