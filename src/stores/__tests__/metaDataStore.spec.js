import { beforeEach, describe, expect, it, vi } from "vitest";
import { createPinia, setActivePinia } from "pinia";

vi.mock("boot/axios", () => ({
  api: { get: vi.fn(), post: vi.fn() },
}));

import { api } from "boot/axios";
import { metaDataStore } from "../metaDataStore";

const VERSION_RESPONSE = {
  corpus_version: "v1.7.0",
  metadata_version: "v1.3.0",
  records_repository_url: "https://example.org/records",
  persons_repository_url: "https://example.org/persons",
};

describe("metaDataStore data version", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    vi.clearAllMocks();
  });

  it("reads the versions from /metadata/version", async () => {
    api.get.mockResolvedValue({ data: VERSION_RESPONSE });
    const store = metaDataStore();

    await store.getDataVersion();

    expect(api.get).toHaveBeenCalledWith("/metadata/version");
    expect(store.dataVersion).toEqual(VERSION_RESPONSE);
  });

  it("builds labels and the download header from the fetched versions", async () => {
    api.get.mockResolvedValue({ data: VERSION_RESPONSE });
    const store = metaDataStore();
    await store.getDataVersion();

    const texts = store.dataVersionTexts();

    expect(texts.records).toBe("SWERIK-records v1.7.0");
    expect(texts.persons).toBe("SWERIK-persons v1.3.0");
    expect(texts.recordsUrl).toBe("https://example.org/records");
    expect(texts.downloadHeader).toContain(
      "Data-version: SWERIK-records v1.7.0, SWERIK-persons v1.3.0",
    );
    expect(texts.downloadHeader).toContain(
      "SWERIK-records: https://example.org/records",
    );
  });

  it("shows no version before the request has finished", () => {
    const texts = metaDataStore().dataVersionTexts();

    expect(texts.records).toBe("SWERIK-records");
    expect(texts.persons).toBe("SWERIK-persons");
  });
});
