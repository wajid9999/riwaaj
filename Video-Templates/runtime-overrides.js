(function () {
  try {
    var match = location.hash.match(/(?:^#|&)data=([^&]+)/);
    if (!match) return;
    var encoded = decodeURIComponent(match[1]).replace(/-/g, "+").replace(/_/g, "/");
    var binary = atob(encoded);
    var bytes = Uint8Array.from(binary, function (c) { return c.charCodeAt(0); });
    var data = JSON.parse(new TextDecoder().decode(bytes));
    var config = window.INVITEORA_CONFIG;
    if (config && data && typeof data === "object" && !Array.isArray(data)) {
      Object.keys(config).forEach(function (key) { delete config[key]; });
      Object.assign(config, data);
    }
  } catch (error) {
    console.warn("Invitation link data could not be read", error);
  }
})();