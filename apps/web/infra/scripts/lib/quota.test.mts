import { describe, expect, test } from "bun:test";
import { quotaProjectEnv } from "./quota.mjs";

describe("quotaProjectEnv", () => {
  test("bills a person's own credentials to the target project", () => {
    expect(quotaProjectEnv("alpha-dev", "authorized_user")).toEqual({
      GOOGLE_CLOUD_QUOTA_PROJECT: "alpha-dev",
      CLOUDSDK_BILLING_QUOTA_PROJECT: "alpha-dev",
    });
  });

  test("bills when no credentials file is named", () => {
    expect(quotaProjectEnv("alpha-dev", undefined)).toEqual({
      GOOGLE_CLOUD_QUOTA_PROJECT: "alpha-dev",
      CLOUDSDK_BILLING_QUOTA_PROJECT: "alpha-dev",
    });
  });

  // Workload Identity Federation: the federated identity may only impersonate the deployer,
  // so a quota project on that exchange fails with USER_PROJECT_DENIED. The deployer's own
  // token already bills to its project.
  test("sets no quota project for federated (external_account) credentials", () => {
    expect(quotaProjectEnv("alpha-dev", "external_account")).toEqual({});
  });
});
