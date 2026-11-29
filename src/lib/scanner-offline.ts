import type { ScanResult } from "@/lib/scan-conflict";

export interface CachedScannerAttendee {
  id: string;
  name: string;
  role: string | null;
  ticket_id: string | null;
  admits: number | null;
  checked_in: boolean;
  checked_in_at: string | null;
}

export interface CachedScannerEvent {
  id: string;
  name: string;
  event_date: string | null;
  city: string | null;
  country: string | null;
  cachedAt: string;
}

export interface ScannerRoster {
  userId: string;
  eventId: string;
  cachedAt: string;
  attendees: CachedScannerAttendee[];
}

export interface OfflineScan {
  key: string;
  userId: string;
  eventId: string;
  attendeeId: string;
  code: string;
  attendeeName: string;
  role: string | null;
  admits: number;
  scannedAt: string;
  status: "pending" | "needs_review";
  issue?: string;
}

const DB_NAME = "eventpadi-door-scanner";
const DB_VERSION = 1;
const EVENTS_STORE = "events";
const ROSTERS_STORE = "rosters";
const SCANS_STORE = "scans";
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

let databasePromise: Promise<IDBDatabase> | null = null;

function openDatabase(): Promise<IDBDatabase> {
  if (typeof indexedDB === "undefined") {
    return Promise.reject(new Error("Offline storage is not available in this browser."));
  }
  if (databasePromise) return databasePromise;

  databasePromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(EVENTS_STORE)) {
        database.createObjectStore(EVENTS_STORE, { keyPath: "key" });
      }
      if (!database.objectStoreNames.contains(ROSTERS_STORE)) {
        database.createObjectStore(ROSTERS_STORE, { keyPath: "key" });
      }
      if (!database.objectStoreNames.contains(SCANS_STORE)) {
        database.createObjectStore(SCANS_STORE, { keyPath: "key" });
      }
    };
    request.onsuccess = () => {
      const database = request.result;
      database.onversionchange = () => database.close();
      resolve(database);
    };
    request.onerror = () => {
      databasePromise = null;
      reject(request.error || new Error("Could not open offline storage."));
    };
    request.onblocked = () => {
      databasePromise = null;
      reject(new Error("Offline storage is busy in another tab. Close other scanner tabs and retry."));
    };
  });

  return databasePromise;
}

function requestValue<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Offline storage request failed."));
  });
}

function transactionComplete(transaction: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error || new Error("Offline storage transaction failed."));
    transaction.onabort = () => reject(transaction.error || new Error("Offline storage transaction was cancelled."));
  });
}

export function scannerEventKey(userId: string, eventId: string) {
  return `${userId}:${eventId}`;
}

export function scannerScanKey(userId: string, eventId: string, attendeeId: string) {
  return `${userId}:${eventId}:${attendeeId}`;
}

export async function saveScannerEvents(userId: string, events: Omit<CachedScannerEvent, "cachedAt">[]) {
  const database = await openDatabase();
  const store = EVENTS_STORE;
  const transaction = database.transaction(store, "readwrite");
  const done = transactionComplete(transaction);
  const objectStore = transaction.objectStore(store);
  const existing = objectStore.getAll();
  existing.onsuccess = () => {
    (existing.result as (CachedScannerEvent & { key: string; userId: string })[])
      .filter((event) => event.userId === userId)
      .forEach((event) => objectStore.delete(event.key));
    const cachedAt = new Date().toISOString();
    events.forEach((event) => objectStore.put({ ...event, key: scannerEventKey(userId, event.id), userId, cachedAt }));
  };
  await done;
}

export async function loadScannerEvents(userId: string): Promise<CachedScannerEvent[]> {
  const database = await openDatabase();
  const transaction = database.transaction(EVENTS_STORE, "readonly");
  const records = await requestValue(transaction.objectStore(EVENTS_STORE).getAll()) as (CachedScannerEvent & { key: string; userId: string })[];
  return records.filter((event) => event.userId === userId);
}

export async function saveScannerRoster(roster: ScannerRoster): Promise<void> {
  const database = await openDatabase();
  const transaction = database.transaction([ROSTERS_STORE, SCANS_STORE], "readwrite");
  const done = transactionComplete(transaction);
  const rosterStore = transaction.objectStore(ROSTERS_STORE);
  const scanStore = transaction.objectStore(SCANS_STORE);
  const scansRequest = scanStore.getAll();
  scansRequest.onsuccess = () => {
    const pendingIds = new Set(
      (scansRequest.result as OfflineScan[])
        .filter((scan) => scan.userId === roster.userId && scan.eventId === roster.eventId && scan.status === "pending")
        .map((scan) => scan.attendeeId),
    );
    const attendees = roster.attendees.map((attendee) =>
      pendingIds.has(attendee.id) ? { ...attendee, checked_in: true } : attendee,
    );
    rosterStore.put({ ...roster, key: scannerEventKey(roster.userId, roster.eventId), attendees });
  };
  await done;
}

export async function loadScannerRoster(userId: string, eventId: string): Promise<ScannerRoster | null> {
  const database = await openDatabase();
  const transaction = database.transaction(ROSTERS_STORE, "readonly");
  const record = await requestValue(transaction.objectStore(ROSTERS_STORE).get(scannerEventKey(userId, eventId)));
  return (record as (ScannerRoster & { key: string }) | undefined) ?? null;
}

function asScanResult(attendee: CachedScannerAttendee, status: ScanResult["status"]): ScanResult {
  return {
    ok: status === "checked_in",
    status,
    attendee: {
      name: attendee.name,
      role: attendee.role || "General",
      admits: attendee.admits ?? 1,
      ticket_id: attendee.ticket_id || attendee.id,
    },
    checkedInAt: attendee.checked_in_at,
  };
}

export function resolveCachedScan(eventId: string, code: string, attendees: CachedScannerAttendee[]): ScanResult {
  const raw = code.trim();
  if (!raw) return { ok: false, status: "invalid", reason: "Empty ticket code." };

  let lookup = raw;
  if (raw.startsWith("{")) {
    try {
      const payload = JSON.parse(raw) as { t?: unknown; e?: unknown };
      const ticket = typeof payload.t === "string" ? payload.t.trim() : "";
      const payloadEvent = typeof payload.e === "string" ? payload.e : "";
      if (!ticket || (payloadEvent && payloadEvent !== eventId)) {
        return {
          ok: false,
          status: "invalid",
          reason: payloadEvent && payloadEvent !== eventId
            ? "This badge was issued for a different event."
            : "This QR code is not a valid EventPadi ticket.",
        };
      }
      lookup = ticket;
    } catch {
      return { ok: false, status: "invalid", reason: "This QR code is not a valid EventPadi ticket." };
    }
  }

  const attendee = UUID_RE.test(lookup)
    ? attendees.find((item) => item.id === lookup)
    : attendees.find((item) => item.ticket_id === lookup);
  if (!attendee) {
    return { ok: false, status: "not_found", reason: "No attendee on this saved event list matches this badge." };
  }
  return asScanResult(attendee, attendee.checked_in ? "already" : "checked_in");
}

export async function queueOfflineScan(input: {
  userId: string;
  eventId: string;
  code: string;
  attendeeId: string;
  scannedAt: string;
}): Promise<"queued" | "already" | "not_found"> {
  const database = await openDatabase();
  const transaction = database.transaction([ROSTERS_STORE, SCANS_STORE], "readwrite");
  const done = transactionComplete(transaction);
  const rosterStore = transaction.objectStore(ROSTERS_STORE);
  const scanStore = transaction.objectStore(SCANS_STORE);
  const key = scannerScanKey(input.userId, input.eventId, input.attendeeId);
  let result: "queued" | "already" | "not_found" = "not_found";
  let rosterReady = false;
  let scanReady = false;
  let cachedRoster: (ScannerRoster & { key: string }) | undefined;
  let existingScan: OfflineScan | undefined;

  const finishReads = () => {
    if (!rosterReady || !scanReady) return;
    const attendee = cachedRoster?.attendees.find((item) => item.id === input.attendeeId);
    if (!attendee) {
      result = "not_found";
      return;
    }
    if (attendee.checked_in || existingScan) {
      result = "already";
      return;
    }

    const scan: OfflineScan = {
      key,
      userId: input.userId,
      eventId: input.eventId,
      attendeeId: attendee.id,
      code: input.code,
      attendeeName: attendee.name,
      role: attendee.role,
      admits: attendee.admits ?? 1,
      scannedAt: input.scannedAt,
      status: "pending",
    };
    scanStore.put(scan);
    rosterStore.put({
      ...cachedRoster,
      attendees: cachedRoster.attendees.map((item) => item.id === attendee.id
        ? { ...item, checked_in: true, checked_in_at: input.scannedAt }
        : item),
    });
    result = "queued";
  };

  const rosterRequest = rosterStore.get(scannerEventKey(input.userId, input.eventId));
  rosterRequest.onsuccess = () => {
    cachedRoster = rosterRequest.result as (ScannerRoster & { key: string }) | undefined;
    rosterReady = true;
    finishReads();
  };
  const scanRequest = scanStore.get(key);
  scanRequest.onsuccess = () => {
    existingScan = scanRequest.result as OfflineScan | undefined;
    scanReady = true;
    finishReads();
  };
  await done;
  return result;
}

export async function markOfflineScanSynced(userId: string, eventId: string, attendeeId: string): Promise<void> {
  const database = await openDatabase();
  const transaction = database.transaction([ROSTERS_STORE, SCANS_STORE], "readwrite");
  const done = transactionComplete(transaction);
  const rosterStore = transaction.objectStore(ROSTERS_STORE);
  const scanStore = transaction.objectStore(SCANS_STORE);
  scanStore.delete(scannerScanKey(userId, eventId, attendeeId));
  const request = rosterStore.get(scannerEventKey(userId, eventId));
  request.onsuccess = () => {
    const roster = request.result as (ScannerRoster & { key: string }) | undefined;
    if (!roster) return;
    rosterStore.put({
      ...roster,
      attendees: roster.attendees.map((attendee) => attendee.id === attendeeId
        ? { ...attendee, checked_in: true }
        : attendee),
    });
  };
  await done;
}

export async function markOfflineScanForReview(
  userId: string,
  eventId: string,
  attendeeId: string,
  issue: string,
): Promise<void> {
  const database = await openDatabase();
  const transaction = database.transaction([ROSTERS_STORE, SCANS_STORE], "readwrite");
  const done = transactionComplete(transaction);
  const rosterStore = transaction.objectStore(ROSTERS_STORE);
  const scanStore = transaction.objectStore(SCANS_STORE);
  const scanRequest = scanStore.get(scannerScanKey(userId, eventId, attendeeId));
  scanRequest.onsuccess = () => {
    const scan = scanRequest.result as OfflineScan | undefined;
    if (scan) scanStore.put({ ...scan, status: "needs_review", issue });
  };
  const rosterRequest = rosterStore.get(scannerEventKey(userId, eventId));
  rosterRequest.onsuccess = () => {
    const roster = rosterRequest.result as (ScannerRoster & { key: string }) | undefined;
    if (!roster) return;
    rosterStore.put({
      ...roster,
      attendees: roster.attendees.map((attendee) => attendee.id === attendeeId
        ? { ...attendee, checked_in: true }
        : attendee),
    });
  };
  await done;
}

export async function listOfflineScans(userId: string, eventId: string, status?: OfflineScan["status"]): Promise<OfflineScan[]> {
  const database = await openDatabase();
  const transaction = database.transaction(SCANS_STORE, "readonly");
  const records = await requestValue(transaction.objectStore(SCANS_STORE).getAll()) as OfflineScan[];
  return records
    .filter((scan) => scan.userId === userId && scan.eventId === eventId && (!status || scan.status === status))
    .sort((a, b) => a.scannedAt.localeCompare(b.scannedAt));
}

export async function markCachedAttendeeCheckedIn(
  userId: string,
  eventId: string,
  attendeeId: string,
  checkedInAt?: string,
): Promise<void> {
  const database = await openDatabase();
  const transaction = database.transaction(ROSTERS_STORE, "readwrite");
  const done = transactionComplete(transaction);
  const store = transaction.objectStore(ROSTERS_STORE);
  const request = store.get(scannerEventKey(userId, eventId));
  request.onsuccess = () => {
    const roster = request.result as (ScannerRoster & { key: string }) | undefined;
    if (!roster) return;
    store.put({
      ...roster,
      attendees: roster.attendees.map((attendee) => attendee.id === attendeeId
        ? { ...attendee, checked_in: true, checked_in_at: checkedInAt ?? attendee.checked_in_at }
        : attendee),
    });
  };
  await done;
}