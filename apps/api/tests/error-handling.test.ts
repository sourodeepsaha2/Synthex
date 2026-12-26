import assert from "node:assert/strict";
import type http from "node:http";
import type { AddressInfo } from "node:net";
import { after, before, describe, it } from "node:test";
import type { ApiErrorResponse } from "@synthex/shared";
import { createApp } from "../src/app.js";

describe("Express API error handling and request tracing", () => {
  let server: http.Server;
  let baseUrl: string;

  before(async () => {
    const app = createApp();
    await new Promise<void>((resolve) => {
      server = app.listen(0, "127.0.0.1", () => {
        const address = server.address() as AddressInfo;
        baseUrl = `http://127.0.0.1:${String(address.port)}`;
        resolve();
      });
    });
  });

  after(async () => {
    await new Promise<void>((resolve, reject) => {
      server.close((err) => {
        if (err) {
          reject(err);
          return;
        }
        resolve();
      });
    });
  });

  it("propagates caller-supplied x-request-id header", async () => {
    const incomingId = "req-trace-12345";
    const res = await fetch(`${baseUrl}/api/health`, {
      headers: { "x-request-id": incomingId },
    });

    assert.equal(res.status, 200);
    assert.equal(res.headers.get("x-request-id"), incomingId);
  });

  it("returns 400 INVALID_JSON with requestId for malformed JSON body", async () => {
    const incomingId = "req-bad-json-1";
    const res = await fetch(`${baseUrl}/api/v1/health`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-request-id": incomingId,
      },
      body: "{invalid json",
    });

    assert.equal(res.status, 400);
    assert.equal(res.headers.get("x-request-id"), incomingId);

    const body = (await res.json()) as ApiErrorResponse;
    assert.equal(body.error.code, "INVALID_JSON");
    assert.equal(body.error.requestId, incomingId);
  });
});
