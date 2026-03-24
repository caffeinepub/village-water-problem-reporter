import { createActorWithConfig } from "../config";

// Types from the backend spec (backend.d.ts contract)
export interface Report {
  id: bigint;
  userId: bigint;
  submitterName: string;
  contactEmail: string;
  villageName: string;
  problemType: string;
  description: string;
  timestamp: bigint;
  status: string;
}

export interface CustomBackend {
  registerUser(name: string, email: string, password: string): Promise<string>;
  loginUser(email: string, password: string): Promise<string>;
  logoutUser(token: string): Promise<void>;
  getUserInfo(token: string): Promise<string>;
  adminLogin(username: string, password: string): Promise<string>;
  adminLogout(token: string): Promise<void>;
  submitReport(
    sessionToken: string,
    villageName: string,
    problemType: string,
    description: string,
  ): Promise<string>;
  getMyReports(sessionToken: string): Promise<Array<Report>>;
  getAllReports(adminToken: string): Promise<Array<Report>>;
  adminUpdateStatus(
    adminToken: string,
    reportId: bigint,
    newStatus: string,
  ): Promise<void>;
  adminDeleteReport(adminToken: string, reportId: bigint): Promise<void>;
}

let _backendPromise: Promise<unknown> | null = null;

function getBackend(): Promise<unknown> {
  if (!_backendPromise) {
    _backendPromise = createActorWithConfig();
  }
  return _backendPromise;
}

export const backend = new Proxy({} as CustomBackend, {
  get(_target, prop: string) {
    return async (...args: unknown[]) => {
      const b = await getBackend();
      return (b as Record<string, (...a: unknown[]) => unknown>)[prop](...args);
    };
  },
});
