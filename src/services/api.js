/*
 * DEMO API LAYER.
 * Replace these functions with fetch/axios calls to your team's BE-02 / BE-06 APIs.
 * Authorization and scheduling decisions must be enforced by the real backend.
 */
const wait = (data) => new Promise(resolve => setTimeout(() => resolve(structuredClone(data)), 180));

let availability = [
  { id: 1, coachId: "coach-1", organizationId: "org-1", day: "Monday", start: "09:00", end: "17:00" },
  { id: 2, coachId: "coach-1", organizationId: "org-1", day: "Tuesday", start: "09:00", end: "17:00" },
  { id: 3, coachId: "coach-1", organizationId: "org-1", day: "Wednesday", start: "10:00", end: "18:00" },
  { id: 4, coachId: "coach-1", organizationId: "org-1", day: "Thursday", start: "09:00", end: "17:00" },
  { id: 5, coachId: "coach-1", organizationId: "org-1", day: "Friday", start: "09:00", end: "17:00" }
];
let exceptions = [];
let leaves = [
  { id: 101, coachId: "coach-1", organizationId: "org-1", from: "2026-12-10", to: "2026-12-10", reason: "Personal work", status: "PENDING" },
  { id: 102, coachId: "coach-2", organizationId: "org-1", from: "2026-12-15", to: "2026-12-16", reason: "Family function", status: "PENDING" },
  { id: 103, coachId: "coach-1", organizationId: "org-1", from: "2026-11-20", to: "2026-11-20", reason: "Appointment", status: "APPROVED" }
];
let nextId = 200;

function authorizeCoach(user, coachId) {
  if (user.role !== "COACH") throw new Error("Only coaches can manage their own availability and submit leave requests.");
  if (user.id !== coachId) throw new Error("You can manage only your own availability and leave requests.");
  if (user.organizationId !== "org-1") throw new Error("Access denied: organization scope mismatch.");
}
function authorizeAdmin(user, coachId) {
  if (!["ORG_ADMIN", "COACH_ADMIN"].includes(user.role)) throw new Error("You are not authorized to perform this action.");
  if (user.organizationId !== "org-1") throw new Error("Access denied: organization scope mismatch.");
  if (user.role === "COACH_ADMIN" && !user.managedCoachIds.includes(coachId)) throw new Error("You are not authorized to manage this coach.");
}

export const api = {
  async getAvailability(user) {
    return wait(availability.filter(x => x.organizationId === user.organizationId &&
      (user.role === "COACH" ? x.coachId === user.id :
       user.role === "COACH_ADMIN" ? user.managedCoachIds.includes(x.coachId) : true)));
  },
  async saveAvailability(user, item) {
    authorizeCoach(user, item.coachId);
    if (item.start >= item.end) throw new Error("End time must be later than start time.");
    // This is mock backend validation only. Real conflict results must come from backend.
    const overlap = availability.find(x => x.id !== item.id && x.coachId === item.coachId &&
      x.day === item.day && item.start < x.end && item.end > x.start);
    if (overlap) throw new Error(`Scheduling conflict: ${overlap.day} ${overlap.start}–${overlap.end}. Reason: overlaps an existing availability interval.`);
    if (item.id) availability = availability.map(x => x.id === item.id ? {...item} : x);
    else availability.push({...item, id: nextId++});
    return wait(item);
  },
  async deleteAvailability(user, id) {
    const item = availability.find(x => x.id === Number(id));
    if (!item) throw new Error("Availability record not found.");
    authorizeCoach(user, item.coachId);
    availability = availability.filter(x => x.id !== Number(id));
    return wait({success:true});
  },
  async getExceptions(user) {
    return wait(exceptions.filter(x => user.role !== "COACH" || x.coachId === user.id));
  },
  async saveException(user, item) {
    authorizeCoach(user, item.coachId);
    if (item.from > item.to) throw new Error("End date must be on or after start date.");
    if (item.id) exceptions = exceptions.map(x => x.id === item.id ? {...item} : x);
    else exceptions.push({...item, id: nextId++});
    return wait(item);
  },
  async getLeaves(user) {
    return wait(leaves.filter(x => x.organizationId === user.organizationId &&
      (user.role === "COACH" ? x.coachId === user.id :
       user.role === "COACH_ADMIN" ? user.managedCoachIds.includes(x.coachId) : true)));
  },
  async createLeave(user, item) {
    authorizeCoach(user, item.coachId);
    if (item.from > item.to) throw new Error("To date must be on or after From date.");
    const created = {...item, id: nextId++, organizationId: user.organizationId, status: "PENDING"};
    leaves.push(created);
    return wait(created);
  },
  async updateLeaveStatus(user, id, status) {
    const leave = leaves.find(x => x.id === Number(id));
    if (!leave) throw new Error("Leave request not found.");
    authorizeAdmin(user, leave.coachId);
    if (user.id === leave.coachId) throw new Error("You cannot approve or reject your own leave request.");
    if (!["APPROVED", "REJECTED"].includes(status)) throw new Error("Invalid leave status.");
    leaves = leaves.map(x => x.id === Number(id) ? {...x, status} : x);
    return wait({success:true});
  }
};