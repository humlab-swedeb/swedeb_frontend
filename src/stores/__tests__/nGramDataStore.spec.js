import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createPinia, setActivePinia } from "pinia";

import sv from "src/i18n/sv/index.js";

vi.mock("boot/axios", () => ({
  api: { get: vi.fn(), post: vi.fn() },
}));

vi.mock("quasar", () => ({
  Notify: { create: vi.fn() },
  copyToClipboard: vi.fn(),
}));

import { api } from "boot/axios";
import { Notify, copyToClipboard } from "quasar";
import {
  nGramDataStore,
  ngramDocumentCount,
  PARTIAL_POLL_MAX_FAILURES,
} from "../nGramDataStore";
import { downloadDataStore } from "../downloadDataStore";

const SOURCE_TICKET_ID = "ngram-ticket-1";
const ARCHIVE_TICKET_ID = "archive-ticket-1";
const DOWNLOAD_KEY = "ngram-speeches-zip";
const ORIGIN = "http://app.test";

function prepareResponse() {
  return {
    data: {
      archive_ticket_id: ARCHIVE_TICKET_ID,
      status: "pending",
      retrieval_url: `http://api.test/v1/downloads/${ARCHIVE_TICKET_ID}`,
    },
  };
}

function statusResponse(status, extra = {}) {
  return { data: { status, ...extra }, headers: { "retry-after": "1" } };
}

function downloadResponse() {
  return {
    data: new Blob(["zip-bytes"]),
    headers: {
      "content-disposition": 'attachment; filename="ngram_speeches.zip"',
    },
  };
}

function httpError(status, detail) {
  const error = new Error(`Request failed with status code ${status}`);
  error.response = { status, data: { detail } };
  return error;
}

// Routes GET calls by URL so tests can script the status sequence.
function routeGets(statuses) {
  const queue = [...statuses];
  api.get.mockImplementation((url) => {
    if (url === `/downloads/${ARCHIVE_TICKET_ID}`) {
      return Promise.resolve(statusResponse(queue.shift() ?? "ready"));
    }
    if (url === `/downloads/${ARCHIVE_TICKET_ID}/download`) {
      return Promise.resolve(downloadResponse());
    }
    return Promise.reject(new Error(`Unexpected GET ${url}`));
  });
}

// The first Notify.create call is the "archive building" notice with the copy-link action.
function buildingNotifyOptions() {
  return Notify.create.mock.calls[0][0];
}

describe("nGramDataStore n-gram speech archive download", () => {
  let store;
  let dlStore;
  let dismissFns;

  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal("window", { location: { origin: ORIGIN } });
    vi.spyOn(console, "error").mockImplementation(() => {});

    setActivePinia(createPinia());
    store = nGramDataStore();
    store.ticketId = SOURCE_TICKET_ID;
    dlStore = downloadDataStore();
    vi.spyOn(dlStore, "setupDownload").mockImplementation(() => {});

    dismissFns = [];
    Notify.create.mockImplementation(() => {
      const dismiss = vi.fn();
      dismissFns.push(dismiss);
      return dismiss;
    });
    copyToClipboard.mockResolvedValue(undefined);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    vi.clearAllMocks();
  });

  async function runDownload(action = "downloadNGramSpeechesZip") {
    const promise = store[action](DOWNLOAD_KEY);
    await vi.runAllTimersAsync();
    return promise;
  }

  describe("start, poll and download", () => {
    it("prepares the archive, polls until ready and hands the blob to the download store", async () => {
      api.post.mockResolvedValue(prepareResponse());
      routeGets(["pending", "ready"]);

      const result = await runDownload();

      expect(result).toBe(true);
      expect(api.post).toHaveBeenCalledOnce();
      expect(api.post).toHaveBeenCalledWith(
        `/tools/ngrams/speeches/archive/${SOURCE_TICKET_ID}?archive_format=zip`,
      );

      const statusCalls = api.get.mock.calls.filter(
        ([url]) => url === `/downloads/${ARCHIVE_TICKET_ID}`,
      );
      expect(statusCalls).toHaveLength(2);
      expect(api.get).toHaveBeenCalledWith(
        `/downloads/${ARCHIVE_TICKET_ID}/download`,
        { responseType: "blob" },
      );

      expect(dlStore.setupDownload).toHaveBeenCalledOnce();
      const [filename, blob] = dlStore.setupDownload.mock.calls[0];
      expect(filename).toBe("ngram_speeches.zip");
      expect(blob).toBeInstanceOf(Blob);

      expect(store.archiveTicketId).toBe(ARCHIVE_TICKET_ID);
      expect(store.archiveTicketStatus).toBe("ready");
      expect(store.archiveRetrievalUrl).toBe(
        `http://api.test/v1/downloads/${ARCHIVE_TICKET_ID}`,
      );
      expect(store.errorMessage).toBe("");
    });

    it.each([
      ["downloadNGramSpeechesZip", "zip"],
      ["downloadNGramSpeechesJsonlGz", "jsonl_gz"],
      ["downloadNGramSpeechesCsvGz", "csv_gz"],
    ])("%s requests the %s archive format", async (action, format) => {
      api.post.mockResolvedValue(prepareResponse());
      routeGets(["ready"]);

      await runDownload(action);

      expect(api.post).toHaveBeenCalledWith(
        `/tools/ngrams/speeches/archive/${SOURCE_TICKET_ID}?archive_format=${format}`,
      );
    });

    it("marks the download key active while running and clears it afterwards", async () => {
      api.post.mockResolvedValue(prepareResponse());
      routeGets(["pending", "ready"]);

      const promise = store.downloadNGramSpeechesZip(DOWNLOAD_KEY);
      expect(dlStore.isDownloadActive(DOWNLOAD_KEY)).toBe(true);

      await vi.runAllTimersAsync();
      await promise;

      expect(dlStore.isDownloadActive(DOWNLOAD_KEY)).toBe(false);
    });

    it("shows the archive-building notice and dismisses it when done", async () => {
      api.post.mockResolvedValue(prepareResponse());
      routeGets(["ready"]);

      await runDownload();

      expect(buildingNotifyOptions().message).toContain(
        sv.downloadFeedback.archiveBuilding,
      );
      expect(dismissFns[0]).toHaveBeenCalledOnce();
    });
  });

  describe("guards", () => {
    it("does nothing but report expiry when there is no source ticket", async () => {
      store.ticketId = null;

      const result = await runDownload();

      expect(result).toBe(false);
      expect(api.post).not.toHaveBeenCalled();
      expect(store.errorMessage).toBe(sv.accessibility.ticketExpired);
    });

    it("does not start a second archive while the same download key is active", async () => {
      dlStore.setDownloadActive(DOWNLOAD_KEY, true);

      const result = await runDownload();

      expect(result).toBe(false);
      expect(api.post).not.toHaveBeenCalled();
    });
  });

  describe("retrieval link", () => {
    it("copies the retrieval page URL and retains the link through the copy-link endpoint", async () => {
      api.post.mockImplementation((url) => {
        if (url === `/downloads/${ARCHIVE_TICKET_ID}/copy-link`) {
          return Promise.resolve({ data: { status: "pending" } });
        }
        return Promise.resolve(prepareResponse());
      });
      routeGets(["pending", "pending", "ready"]);

      const promise = store.downloadNGramSpeechesZip(DOWNLOAD_KEY);
      await vi.advanceTimersByTimeAsync(0);

      const copyAction = buildingNotifyOptions().actions[0];
      expect(copyAction.label).toBe(sv.downloadRetrievalPage.copyLink);
      copyAction.handler();

      await vi.runAllTimersAsync();
      const result = await promise;

      expect(copyToClipboard).toHaveBeenCalledWith(
        `${ORIGIN}/download/${ARCHIVE_TICKET_ID}`,
      );
      expect(api.post).toHaveBeenCalledWith(
        `/downloads/${ARCHIVE_TICKET_ID}/copy-link`,
      );
      expect(result).toBe(true);
      expect(dlStore.setupDownload).toHaveBeenCalledOnce();
    });

    it("skips the download when the user closes the notice after copying the link", async () => {
      api.post.mockImplementation((url) => {
        if (url === `/downloads/${ARCHIVE_TICKET_ID}/copy-link`) {
          return Promise.resolve({ data: { status: "pending" } });
        }
        return Promise.resolve(prepareResponse());
      });
      routeGets(["pending", "pending", "ready"]);

      const promise = store.downloadNGramSpeechesZip(DOWNLOAD_KEY);
      await vi.advanceTimersByTimeAsync(0);

      buildingNotifyOptions().actions[0].handler();
      const copiedNotifyOptions = Notify.create.mock.calls[1][0];
      copiedNotifyOptions.actions[0].handler();

      await vi.runAllTimersAsync();
      const result = await promise;

      expect(result).toBe(true);
      expect(api.get).not.toHaveBeenCalledWith(
        `/downloads/${ARCHIVE_TICKET_ID}/download`,
        expect.anything(),
      );
      expect(dlStore.setupDownload).not.toHaveBeenCalled();
      const lastNotify = Notify.create.mock.calls.at(-1)[0];
      expect(lastNotify.message).toBe(sv.downloadFeedback.archiveAborted);
    });
  });

  describe("errors", () => {
    it("shows the backend detail when the search has no speeches (422)", async () => {
      api.post.mockRejectedValue(
        httpError(422, "Source ticket has no speeches to archive"),
      );

      const result = await runDownload();

      expect(result).toBe(false);
      expect(store.errorMessage).toBe(
        "Source ticket has no speeches to archive",
      );
      expect(store.ticketId).toBe(SOURCE_TICKET_ID);
      expect(Notify.create).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "negative",
          message: "Source ticket has no speeches to archive",
        }),
      );
      expect(dlStore.isDownloadActive(DOWNLOAD_KEY)).toBe(false);
    });

    it("resets the n-gram ticket when the source ticket has expired (404)", async () => {
      api.post.mockRejectedValue(httpError(404, "Ticket not found or expired"));

      const result = await runDownload();

      expect(result).toBe(false);
      expect(store.errorMessage).toBe(sv.accessibility.ticketExpired);
      expect(store.ticketId).toBeNull();
    });

    it("resets the n-gram ticket when the server is busy (429)", async () => {
      api.post.mockRejectedValue(httpError(429, "Too many requests"));

      const result = await runDownload();

      expect(result).toBe(false);
      expect(store.errorMessage).toBe(sv.accessibility.tooManyRequests);
      expect(store.ticketId).toBeNull();
    });

    it("reports a failed archive build without downloading", async () => {
      api.post.mockResolvedValue(prepareResponse());
      api.get.mockResolvedValue(
        statusResponse("error", { error: "Archive generation failed" }),
      );

      const result = await runDownload();

      expect(result).toBe(false);
      expect(store.errorMessage).toBe("Archive generation failed");
      expect(store.archiveTicketStatus).toBe("error");
      expect(dlStore.setupDownload).not.toHaveBeenCalled();
      expect(dismissFns[0]).toHaveBeenCalledOnce();
    });
  });
});

describe("nGramDataStore partial poller", () => {
  const TICKET_ID = "ngram-ticket-poll";
  let store;

  function networkError() {
    const error = new Error("Network Error");
    error.request = {};
    return error;
  }

  function pageResponse(status, aggregateVersion) {
    return {
      status: 200,
      data: {
        status,
        items: [{ ngram: "och det", count: 3, documents: [] }],
        total_hits: 1,
        total_pages: 1,
        aggregate_version: aggregateVersion,
        shards_complete: status === "ready" ? 32 : 26,
        shards_total: 32,
      },
    };
  }

  // Scripts the status endpoint; each entry is a status payload or an Error to reject with.
  function routePollerGets(
    statusSteps,
    pageStep = (url) => pageResponse("ready", 2),
  ) {
    const queue = [...statusSteps];
    api.get.mockImplementation((url) => {
      if (url === `/tools/ngrams/status/${TICKET_ID}`) {
        const step = queue.shift();
        return step instanceof Error
          ? Promise.reject(step)
          : Promise.resolve({ data: step });
      }
      if (url === `/tools/ngrams/page/${TICKET_ID}`) {
        const step = pageStep(url);
        return step instanceof Error
          ? Promise.reject(step)
          : Promise.resolve(step);
      }
      return Promise.reject(new Error(`Unexpected GET ${url}`));
    });
  }

  function statusGets() {
    return api.get.mock.calls.filter(([url]) => url.includes("/status/"));
  }

  async function runPoller() {
    const promise = store._startPartialPoller(store.requestSequence);
    await vi.runAllTimersAsync();
    return promise;
  }

  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal("window", {
      setTimeout: (callback, delay) => setTimeout(callback, delay),
    });
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.spyOn(console, "warn").mockImplementation(() => {});

    setActivePinia(createPinia());
    store = nGramDataStore();
    store.ticketId = TICKET_ID;
    store.ticketStatus = "partial";
    store.aggregateVersion = 1;
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    vi.clearAllMocks();
  });

  it("keeps polling after a failed status request and loads the ready result", async () => {
    routePollerGets([
      networkError(),
      {
        status: "partial",
        aggregate_version: 1,
        shards_complete: 27,
        shards_total: 32,
      },
      {
        status: "ready",
        aggregate_version: 2,
        shards_complete: 32,
        shards_total: 32,
      },
    ]);

    await runPoller();

    expect(statusGets()).toHaveLength(3);
    expect(store.ticketStatus).toBe("ready");
    expect(store.shardsComplete).toBe(32);
    expect(store.nGrams).toEqual([
      { ngram: "och det", count: 3, documents: [] },
    ]);
    expect(store.errorMessage).toBe("");
  });

  it("repeats a failed page request on the next poll", async () => {
    routePollerGets(
      [
        {
          status: "partial",
          aggregate_version: 2,
          shards_complete: 26,
          shards_total: 32,
        },
        {
          status: "partial",
          aggregate_version: 2,
          shards_complete: 27,
          shards_total: 32,
        },
        {
          status: "ready",
          aggregate_version: 3,
          shards_complete: 32,
          shards_total: 32,
        },
      ],
      (() => {
        let calls = 0;
        return () => {
          calls += 1;
          if (calls === 1) return networkError();
          return calls === 2
            ? pageResponse("partial", 2)
            : pageResponse("ready", 3);
        };
      })(),
    );

    await runPoller();

    const pageGets = api.get.mock.calls.filter(([url]) =>
      url.includes("/page/"),
    );
    expect(pageGets).toHaveLength(3);
    expect(store.ticketStatus).toBe("ready");
    expect(store.aggregateVersion).toBe(3);
    expect(store.errorMessage).toBe("");
  });

  it("reports an error after repeated failures", async () => {
    routePollerGets(
      Array.from({ length: PARTIAL_POLL_MAX_FAILURES + 2 }, networkError),
    );

    await runPoller();

    expect(statusGets()).toHaveLength(PARTIAL_POLL_MAX_FAILURES);
    expect(store.errorMessage).toBe("Network Error");
  });

  it("stops and reports expiry when the ticket is gone", async () => {
    const gone = new Error("Request failed with status code 404");
    gone.response = { status: 404, data: {} };
    routePollerGets([gone]);

    await runPoller();

    expect(statusGets()).toHaveLength(1);
    expect(store.ticketId).toBeNull();
    expect(store.errorMessage).toBe(sv.accessibility.ticketExpired);
  });
});

describe("nGramDataStore waiting for a ticket", () => {
  const TICKET_ID = "ngram-ticket-wait";
  let store;

  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal("window", {
      setTimeout: (callback, delay) => setTimeout(callback, delay),
    });
    setActivePinia(createPinia());
    store = nGramDataStore();
    store.ticketId = TICKET_ID;
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    vi.clearAllMocks();
  });

  it("fails at once when the ticket reports an error", async () => {
    api.get.mockResolvedValue({ data: { status: "error", error: "boom" } });

    const result = store._waitForTicketReady(store.requestSequence);
    const assertion = expect(result).rejects.toThrow("boom");
    await vi.runAllTimersAsync();
    await assertion;

    expect(api.get).toHaveBeenCalledTimes(1);
  });

  it("waits between retries after a network error", async () => {
    const error = new Error("Network Error");
    error.request = {};
    api.get
      .mockRejectedValueOnce(error)
      .mockResolvedValueOnce({ data: { status: "ready" } });

    const result = store._waitForTicketReady(store.requestSequence);
    await vi.advanceTimersByTimeAsync(0);
    expect(api.get).toHaveBeenCalledTimes(1);

    await vi.runAllTimersAsync();
    await expect(result).resolves.toBe(true);
    expect(api.get).toHaveBeenCalledTimes(2);
  });
});

describe("nGramDataStore page requests", () => {
  const TICKET_ID = "ngram-ticket-page";
  let store;

  beforeEach(() => {
    setActivePinia(createPinia());
    store = nGramDataStore();
    store.ticketId = TICKET_ID;
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.clearAllMocks();
  });

  it("asks for pages without speech IDs", async () => {
    api.get.mockResolvedValue({
      status: 200,
      data: {
        status: "ready",
        items: [
          {
            ngram: "och det",
            count: 325320,
            document_count: 231411,
            documents: [],
          },
        ],
        total_hits: 1,
        total_pages: 1,
      },
    });

    await store.fetchNgramPage({ page: 1, rowsPerPage: 10 });

    expect(api.get).toHaveBeenCalledWith(`/tools/ngrams/page/${TICKET_ID}`, {
      params: expect.objectContaining({ include_documents: false }),
    });
    expect(ngramDocumentCount(store.nGrams[0])).toBe(231411);
  });
});

describe("ngramDocumentCount", () => {
  it("uses document_count when the API sends it", () => {
    expect(ngramDocumentCount({ document_count: 3, documents: [] })).toBe(3);
  });

  it("falls back to the documents list from older API versions", () => {
    expect(ngramDocumentCount({ documents: ["i-1", "i-2"] })).toBe(2);
  });

  it("is 0 when neither is present", () => {
    expect(ngramDocumentCount({})).toBe(0);
  });
});
