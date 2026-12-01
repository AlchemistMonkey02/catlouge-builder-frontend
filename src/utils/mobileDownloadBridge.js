/**
 * Cross-platform file download utility:
 * - Inside Expo React Native WebView: bridges to native FileSystem + SAF/Sharing via postMessage.
 * - In desktop/mobile browsers: performs standard anchor/Blob downloads.
 */

const MIME_BY_EXT = {
  pdf: "application/pdf",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  csv: "text/csv",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  xls: "application/vnd.ms-excel",
  zip: "application/zip",
  json: "application/json",
};

export function isNativeMobileApp() {
  return typeof window !== "undefined" && Boolean(window.ReactNativeWebView);
}

export function sanitizeFilename(name, fallback = "download.bin") {
  const clean = String(name || fallback)
    .trim()
    .replace(/[\\/:*?"<>|\x00-\x1f]/g, "_")
    .replace(/\s+/g, "_");
  return clean || fallback;
}

export function inferMimeType(filename, explicitMime) {
  if (explicitMime) return explicitMime;
  const ext = String(filename || "").split(".").pop()?.toLowerCase() || "";
  return MIME_BY_EXT[ext] || "application/octet-stream";
}

function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Failed to read file blob"));
    reader.readAsDataURL(blob);
  });
}

export async function triggerFileDownload({
  dataUrl,
  blob,
  url,
  filename = "download",
  mimeType,
  includeAuth = false,
  headers = {},
}) {
  const safeName = sanitizeFilename(filename);
  const resolvedMime = inferMimeType(safeName, mimeType || blob?.type);

  if (isNativeMobileApp()) {
    if (url && !url.startsWith("blob:") && !url.startsWith("data:")) {
      const authHeaders = { ...headers };
      if (includeAuth) {
        try {
          const token = localStorage.getItem("token");
          if (token && !authHeaders.Authorization) {
            authHeaders.Authorization = `Bearer ${token}`;
          }
        } catch (_) {}
      }
      window.ReactNativeWebView.postMessage(
        JSON.stringify({
          type: "DOWNLOAD_URL",
          url,
          filename: safeName,
          mimeType: resolvedMime,
          headers: authHeaders,
        })
      );
      return true;
    }

    let finalDataUrl = dataUrl;
    if (!finalDataUrl && blob) {
      finalDataUrl = await blobToDataUrl(blob);
    }
    if (!finalDataUrl && url && url.startsWith("data:")) {
      finalDataUrl = url;
    }
    if (!finalDataUrl && url && url.startsWith("blob:")) {
      const res = await fetch(url);
      const fetchedBlob = await res.blob();
      finalDataUrl = await blobToDataUrl(fetchedBlob);
    }

    if (finalDataUrl) {
      const CHUNK_SIZE = 200000;
      if (finalDataUrl.length <= CHUNK_SIZE) {
        window.ReactNativeWebView.postMessage(
          JSON.stringify({
            type: "DOWNLOAD_FILE",
            filename: safeName,
            mimeType: resolvedMime,
            dataUrl: finalDataUrl,
          })
        );
      } else {
        const transferId = `dl_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
        const totalChunks = Math.ceil(finalDataUrl.length / CHUNK_SIZE);
        window.ReactNativeWebView.postMessage(
          JSON.stringify({
            type: "DOWNLOAD_CHUNK_START",
            transferId,
            filename: safeName,
            mimeType: resolvedMime,
            totalChunks,
          })
        );
        for (let i = 0; i < totalChunks; i++) {
          window.ReactNativeWebView.postMessage(
            JSON.stringify({
              type: "DOWNLOAD_CHUNK",
              transferId,
              index: i,
              chunk: finalDataUrl.slice(i * CHUNK_SIZE, (i + 1) * CHUNK_SIZE),
            })
          );
        }
        window.ReactNativeWebView.postMessage(
          JSON.stringify({
            type: "DOWNLOAD_CHUNK_END",
            transferId,
          })
        );
      }
      return true;
    }
  }

  // Standard browser download fallback
  let objectUrl = null;
  let href = dataUrl || url;
  if (!href && blob) {
    objectUrl = URL.createObjectURL(blob);
    href = objectUrl;
  }
  if (!href) return false;

  const link = document.createElement("a");
  link.href = href;
  link.download = safeName;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  if (objectUrl) {
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
  }
  return true;
}
