# Project Architecture

- Keep the installable scanner as a manifest-only app launched at `/scanner`, with event selection before `/scan/:eventId`; avoid service workers unless offline use is explicitly requested, because this keeps preview behavior safe and scanning online-dependent.
- Store optional seat labels on attendees and read them from verified scan responses; never include mutable seating in QR identity, so reassignment preserves existing passes.