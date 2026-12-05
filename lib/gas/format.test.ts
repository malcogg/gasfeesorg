import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { formatGwei, formatGweiWithUnit, formatUsd } from "@/lib/gas/format";
import { feeLevelFromSendUsd } from "@/lib/gas/fee-level";

describe("formatUsd", () => {
  it("uses two decimals for normal amounts", () => {
    assert.equal(formatUsd(0.0628), "$0.06");
    assert.equal(formatUsd(1.2), "$1.20");
  });

  it("uses <$0.01 under one cent", () => {
    assert.equal(formatUsd(0.009), "<$0.01");
    assert.equal(formatUsd(0), "<$0.01");
  });

  it("handles null", () => {
    assert.equal(formatUsd(null), "—");
  });
});

describe("formatGweiWithUnit", () => {
  it("includes a space before gwei", () => {
    assert.equal(formatGweiWithUnit(0.32), "0.32 gwei");
    assert.equal(formatGwei(0.32), "0.32");
  });
});

describe("feeLevelFromSendUsd", () => {
  it("does not mark sub-cent sends as busy", () => {
    assert.equal(feeLevelFromSendUsd(0.009), "cheap");
  });

  it("bands absolute USD thresholds", () => {
    assert.equal(feeLevelFromSendUsd(0.04), "cheap");
    assert.equal(feeLevelFromSendUsd(0.5), "normal");
    assert.equal(feeLevelFromSendUsd(2), "busy");
  });
});
