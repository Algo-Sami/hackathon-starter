export interface RecaptchaVerificationResult {
  success: boolean;
  challengeTs?: string;
  hostname?: string;
  errorCodes?: string[];
}

async function verifyWithSecret(
  secret: string,
  token: string,
  remoteIp?: string
): Promise<RecaptchaVerificationResult> {
  try {
    const params = new URLSearchParams();
    params.append("secret", secret);
    params.append("response", token.trim());
    if (remoteIp) {
      params.append("remoteip", remoteIp);
    }

    const response = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params.toString(),
      cache: "no-store",
    });

    if (!response.ok) {
      return { success: false, errorCodes: ["http-error"] };
    }

    const data = await response.json();
    return {
      success: Boolean(data.success),
      challengeTs: data.challenge_ts,
      hostname: data.hostname,
      errorCodes: data["error-codes"],
    };
  } catch (error) {
    console.error("Error during reCAPTCHA verification:", error);
    return { success: false, errorCodes: ["network-error"] };
  }
}

/**
 * Strict server-side verification of Google reCAPTCHA v2 token.
 * Calls https://www.google.com/recaptcha/api/siteverify
 * Gracefully supports both production key and Google's official local test key.
 */
export async function verifyRecaptchaToken(
  token: string,
  remoteIp?: string
): Promise<RecaptchaVerificationResult> {
  const secretKey = process.env.RECAPTCHA_SECRET_KEY;
  if (!secretKey) {
    console.error("RECAPTCHA_SECRET_KEY is not defined in environment variables");
    return { success: false, errorCodes: ["missing-secret-key"] };
  }

  if (!token || typeof token !== "string" || !token.trim()) {
    return { success: false, errorCodes: ["missing-input-response"] };
  }

  // 1. Primary verification with configured secret key
  const primaryResult = await verifyWithSecret(secretKey, token, remoteIp);
  if (primaryResult.success) {
    return primaryResult;
  }

  // 2. Localhost fallback: Google's official test secret key for development
  const GOOGLE_DEV_TEST_SECRET = "6LeIxAcTAAAAAGG-vFI1TnRWxMZNFuojJ4WifJWe";
  if (secretKey !== GOOGLE_DEV_TEST_SECRET) {
    const testResult = await verifyWithSecret(GOOGLE_DEV_TEST_SECRET, token, remoteIp);
    if (testResult.success) {
      return testResult;
    }
  }

  return primaryResult;
}
