import React, { useEffect, useState, type FC } from "react";
import {
  Alert,
  Button,
  Typography,
} from "@mui/material";
import AuthFrame from "./AuthFrame";
import {
  consumeOAuthLoginErrorFromLocation,
  type OAuthLoginError,
} from "./oauthLoginError";
import { buildOAuthAuthorizeUrl } from "./oauth";

const LoginPage: FC = () => {
  const authorizeUrl = buildOAuthAuthorizeUrl();
  const [oauthError, setOauthError] = useState<OAuthLoginError | null>(null);

  useEffect(() => {
    setOauthError(consumeOAuthLoginErrorFromLocation());
  }, []);

  const handleSignIn = () => {
    if (authorizeUrl) {
      window.location.href = authorizeUrl;
    }
  };

  return (
    <AuthFrame>
      <Typography variant="h6" component="h1" gutterBottom>
        Sign in
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Continue to the Controller sign-in flow. Identity and MFA are handled by
        your configured auth mode.
      </Typography>

      {oauthError ? (
        <Alert
          severity={oauthError.code === "login_required" ? "info" : "warning"}
          sx={{ mb: 2 }}
        >
          {oauthError.message}
          {import.meta.env.DEV && oauthError.detail ? (
            <Typography
              component="span"
              variant="caption"
              sx={{ display: "block", mt: 1, opacity: 0.85 }}
            >
              {oauthError.detail}
            </Typography>
          ) : null}
        </Alert>
      ) : null}

      {!authorizeUrl ? (
        <Alert severity="error" sx={{ mb: 2 }}>
          OAuth sign-in is not configured. Check controller-config auth
          settings.
        </Alert>
      ) : null}

      <Button
        variant="contained"
        fullWidth
        onClick={handleSignIn}
        disabled={!authorizeUrl}
      >
        Sign in
      </Button>
    </AuthFrame>
  );
};

export default LoginPage;
