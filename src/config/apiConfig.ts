// 環境ごとに適切な設定ファイルをimport
let config: { API_BASE_URL: string };

switch (import.meta.env.MODE) {
  case "production":
    config = await import("./apiConfig.production");
    break;
  case "development":
    config = await import("./apiConfig.development");
    break;
  default:
    config = await import("./apiConfig.development");
}

export const API_BASE_URL = config.API_BASE_URL;
