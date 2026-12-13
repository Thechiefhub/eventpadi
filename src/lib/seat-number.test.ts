import { describe, expect, it } from "vitest";
import { normalizeSeatNumber } from "./seat-number";
import { buildQrPayload } from "./ticket";

describe("manual badge seat assignments", () => {
  it("preserves a manually assigned General admission seat", () => {
    expect(normalizeSeatNumber("  24  ")).toBe("24");
  });
  it("preserves a manually assigned VIP row and seat", () => {
    expect(normalizeSeatNumber(" VIP A-12 ")).toBe("VIP A-12");
  });
  it("allows clearing an optional seat", () => {
    expect(normalizeSeatNumber("   ")).toBeNull();
  });
  it("keeps the unique QR identity unchanged when a seat is reassigned", () => {
    const attendee = { ticketRef: "TKT-7A2B9C", eventId: "event-1", registrationId: "attendee-1", seat_number: "24" };
    expect(buildQrPayload({ ...attendee, seat_number: "VIP A-12" } as typeof attendee)).toBe(buildQrPayload(attendee));
    expect(buildQrPayload({ ...attendee, registrationId: "attendee-2" })).not.toBe(buildQrPayload(attendee));
  });
});