# Coach Availability & Leave Management (Frontend Demo)

## Run locally
1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the localhost URL printed in the terminal.

## Demo roles
Use the role selector in the top-right:
- Alex Morgan — Coach
- Jordan Lee — Org Admin
- Taylor Smith — Authorized Coach Admin

## Included
- Recurring weekly availability: add, edit, delete
- Dated exceptions: available/unavailable date ranges
- Coach leave submission and status history
- Admin approval/rejection
- Role-scoped demo data and authorization errors
- Mock scheduling conflict response; adjacent intervals are allowed because overlap uses strict inequalities (`start < existingEnd && end > existingStart`)

## Important integration notes
This is a frontend prototype with in-memory mock data. It is NOT production security and data resets when the page reloads.
Replace `src/services/api.js` with your team's real BE-02 / BE-06 API calls and exact D-11 contracts.
- Backend must enforce authentication, role permissions, coach ownership, organization boundaries, and approval rules.
- Frontend should display leave status and scheduling conflicts exactly as returned by the backend.
- Do not independently infer whether a coach is available.
- Confirm the backend's timezone and daylight-saving contract; render timestamps according to that contract.
- Ask your lead for API endpoints, request/response examples, authentication method, and error format.
