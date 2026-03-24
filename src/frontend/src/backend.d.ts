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

export interface backendInterface {
    registerUser(name: string, email: string, password: string): Promise<string>;
    loginUser(email: string, password: string): Promise<string>;
    logoutUser(token: string): Promise<void>;
    getUserInfo(token: string): Promise<string>;
    adminLogin(username: string, password: string): Promise<string>;
    adminLogout(token: string): Promise<void>;
    submitReport(sessionToken: string, villageName: string, problemType: string, description: string): Promise<string>;
    getMyReports(sessionToken: string): Promise<Array<Report>>;
    getAllReports(adminToken: string): Promise<Array<Report>>;
    adminUpdateStatus(adminToken: string, reportId: bigint, newStatus: string): Promise<void>;
    adminDeleteReport(adminToken: string, reportId: bigint): Promise<void>;
}
