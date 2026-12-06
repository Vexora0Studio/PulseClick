export interface DownloadConfig {
  appVersion: string;
  exeDownloadUrl: string;
  portableZipUrl: string;
  fileSize: string;
  sha256: string;
  supportedOS: string;
}

const BASE_URL =
  typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL
    ? import.meta.env.BASE_URL
    : './';

export const DOWNLOAD_CONFIG: DownloadConfig = {
  appVersion: 'v2.4.0',
  exeDownloadUrl: `${BASE_URL}downloads/AutoClicker-Setup.exe`,
  portableZipUrl: `${BASE_URL}downloads/AutoClicker-Portable.zip`,
  fileSize: '4.8 MB',
  sha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
  supportedOS: 'Windows 11 / 10 / 8.1 (64-bit)',
};
