# Aura Fitness ERP Security Specification

## 1. Data Invariants
- A membership subscription cannot exist without a valid User ID (Member) and a valid Plan ID.
- Only Managers/Owners can update financial records or inventory.
- Attendance logs are read-only for Members (their own) and writeable by Receptionists/Managers.
- Members cannot change their own Role.
- Users can only read/write their own sensitive profile data (PII) like medical conditions.
- PIN codes must be protected and comparison should be handled carefully (or kept in a private sub-collection).

## 2. The "Dirty Dozen" Payloads (Expected DENIED)

1. **Identity Spoofing**: A Member trying to update their role to 'OWNER'.
2. **PII Leak**: A Member trying to read another Member's `medicalConditions`.
3. **Ghost Subscription**: Unauthorized creation of a Subscription for another user.
4. **Price Manipulation**: Member trying to update a Payment record amount.
5. **Attendance Forgery**: Member creating an Attendance record for themselves at a time in the future.
6. **Plan Sabotage**: Trainer trying to delete a MembershipPlan.
7. **Inventory Theft**: Receptionist trying to zero out stock without a Payment record.
8. **Role Escalation**: Anonymous user trying to create a User profile with 'MANAGER' role.
9. **PIN Guessing**: Script trying to list all users to see `pin` fields (if exposed).
10. **Subscription Extension**: Member trying to change their `endDate` on an existing Subscription.
11. **Cross-Branch Access**: Staff from Branch A trying to delete records from Branch B (if branch-scoped).
12. **System Injection**: Long junk strings in `uid` or `id` fields.

## 3. Test Runner (Draft)
A `firestore.rules.test.ts` will verify these.

---
Next: Drafting rules.
