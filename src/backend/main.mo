import Map "mo:core/Map";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Runtime "mo:core/Runtime";

actor {

  type User = {
    id : Nat;
    name : Text;
    email : Text;
    password : Text;
  };

  type Report = {
    id : Nat;
    userId : Nat;
    submitterName : Text;
    contactEmail : Text;
    villageName : Text;
    problemType : Text;
    description : Text;
    timestamp : Int;
    status : Text;
  };

  let users = Map.empty<Nat, User>();
  let emailIndex = Map.empty<Text, Nat>();
  let sessions = Map.empty<Text, Nat>();
  let adminSessions = Map.empty<Text, Bool>();
  let reports = Map.empty<Nat, Report>();

  var nextUserId = 1;
  var nextReportId = 1;

  func generateToken(prefix : Text, id : Nat) : Text {
    prefix # "-" # id.toText() # "-" # Time.now().toText();
  };

  public func registerUser(name : Text, email : Text, password : Text) : async Text {
    if (emailIndex.containsKey(email)) {
      return "error:Email already registered";
    };
    let id = nextUserId;
    nextUserId += 1;
    let user : User = { id; name; email; password };
    users.add(id, user);
    emailIndex.add(email, id);
    let token = generateToken("u", id);
    sessions.add(token, id);
    "ok:" # token;
  };

  public func loginUser(email : Text, password : Text) : async Text {
    switch (emailIndex.get(email)) {
      case (null) { "error:Email not found" };
      case (?uid) {
        switch (users.get(uid)) {
          case (null) { "error:User not found" };
          case (?user) {
            if (user.password != password) {
              "error:Incorrect password"
            } else {
              let token = generateToken("u", uid);
              sessions.add(token, uid);
              "ok:" # token;
            };
          };
        };
      };
    };
  };

  public func logoutUser(token : Text) : async () {
    sessions.remove(token);
  };

  public query func getUserInfo(token : Text) : async Text {
    switch (sessions.get(token)) {
      case (null) { "error:Invalid session" };
      case (?uid) {
        switch (users.get(uid)) {
          case (null) { "error:User not found" };
          case (?user) { "ok:" # user.name # ":" # user.email };
        };
      };
    };
  };

  public func adminLogin(username : Text, password : Text) : async Text {
    if (username == "clean water" and password == "246813579") {
      let token = generateToken("a", nextUserId);
      adminSessions.add(token, true);
      "ok:" # token;
    } else {
      "error:Invalid admin credentials";
    };
  };

  public func adminLogout(token : Text) : async () {
    adminSessions.remove(token);
  };

  public func submitReport(
    sessionToken : Text,
    villageName : Text,
    problemType : Text,
    description : Text
  ) : async Text {
    switch (sessions.get(sessionToken)) {
      case (null) { "error:Invalid session" };
      case (?uid) {
        switch (users.get(uid)) {
          case (null) { "error:User not found" };
          case (?user) {
            let id = nextReportId;
            nextReportId += 1;
            let report : Report = {
              id;
              userId = uid;
              submitterName = user.name;
              contactEmail = user.email;
              villageName;
              problemType;
              description;
              timestamp = Time.now();
              status = "pending";
            };
            reports.add(id, report);
            "ok:" # id.toText();
          };
        };
      };
    };
  };

  public query func getMyReports(sessionToken : Text) : async [Report] {
    switch (sessions.get(sessionToken)) {
      case (null) { [] };
      case (?uid) {
        reports.values().toArray().filter(func(r : Report) : Bool { r.userId == uid });
      };
    };
  };

  public query func getAllReports(adminToken : Text) : async [Report] {
    if (not adminSessions.containsKey(adminToken)) {
      Runtime.trap("Unauthorized");
    };
    reports.values().toArray();
  };

  public func adminUpdateStatus(adminToken : Text, reportId : Nat, newStatus : Text) : async () {
    if (not adminSessions.containsKey(adminToken)) {
      Runtime.trap("Unauthorized");
    };
    switch (reports.get(reportId)) {
      case (null) { Runtime.trap("Report not found") };
      case (?r) {
        reports.add(reportId, { r with status = newStatus });
      };
    };
  };

  public func adminDeleteReport(adminToken : Text, reportId : Nat) : async () {
    if (not adminSessions.containsKey(adminToken)) {
      Runtime.trap("Unauthorized");
    };
    reports.remove(reportId);
  };
};
