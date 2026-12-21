import { createEnquiryApp } from './app';
import { getServerConfig, hasEmailCredentials } from './config';

const config = getServerConfig();
const app = createEnquiryApp({ config });

app.listen(config.port, () => {
  console.log(`[kestrel-api] Listening on http://localhost:${config.port}`);
  if (!hasEmailCredentials(config)) {
    console.warn(
      '[kestrel-api] Warning: Email delivery credentials are not set in .env (set RESEND_API_KEY or SMTP_USER + SMTP_PASS).'
    );
  } else {
    console.log(`[kestrel-api] Email target configured for ${config.companyEmail}`);
  }
});
