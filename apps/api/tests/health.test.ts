import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";
import { after, before, describe, it } from "node:test";
import type http from "node:http";
import type { ApiErrorResponse, HealthResponse } from "@synthex/shared";
import { createApp } from "../src/app.js";

describe("Express API foundation endpoints", () => {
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

  it("returns ok on GET /api/health with request-id header", async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    assert.equal(res.status, 200);
    assert.ok(res.headers.get("x-request-id"));

    const body = (await res.json()) as HealthResponse;
    assert.equal(body.status, "ok");
    assert.equal(body.service, "api");
    assert.equal(body.version, "0.1.0");
    assert.equal(typeof body.uptimeSeconds, "number");
  });

  it("returns ok on GET /api/v1/health", async () => {
    const res = await fetch(`${baseUrl}/api/v1/health`);
    assert.equal(res.status, 200);

    const body = (await res.json()) as HealthResponse;
    assert.equal(body.status, "ok");
    assert.equal(body.service, "api");
  });

  it("returns structured 404 ApiErrorResponse on unknown routes", async () => {
    const res = await fetch(`${baseUrl}/api/v1/does-not-exist`);
    assert.equal(res.status, 404);

    const body = (await res.json()) as ApiErrorResponse;
    assert.equal(body.error.code, "NOT_FOUND");
    assert.ok(body.error.requestId);
  });
});
