import { readFileSync } from "node:fs";

/**
 * The environment that bills API calls to the target project: Google's client libraries
 * (the Firebase CLI) read GOOGLE_CLOUD_QUOTA_PROJECT, gcloud reads CLOUDSDK_BILLING_QUOTA_PROJECT.
 *
 * None for federated credentials (`external_account`, as google-github-actions/auth writes
 * for Workload Identity Federation): gcloud would send the quota project on the token exchange
 * too, where the caller is the federated identity, which may only impersonate the deployer, so
 * it fails with USER_PROJECT_DENIED. The deployer's token bills to its own project anyway.
 */
export const quotaProjectEnv = (project: string, credentialsType: string | undefined): Record<string, string> =>
  credentialsType === "external_account"
    ? {}
    : { GOOGLE_CLOUD_QUOTA_PROJECT: project, CLOUDSDK_BILLING_QUOTA_PROJECT: project };

/** The `type` of the credentials file GOOGLE_APPLICATION_CREDENTIALS names, if it names one. */
export const credentialsFileType = (path = process.env["GOOGLE_APPLICATION_CREDENTIALS"]): string | undefined => {
  if (!path) return undefined;
  try {
    const parsed: unknown = JSON.parse(readFileSync(path, "utf8"));
    const type = (parsed as { type?: unknown }).type;
    return typeof type === "string" ? type : undefined;
  } catch {
    return undefined;
  }
};
