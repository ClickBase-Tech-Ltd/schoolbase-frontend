import assert from 'node:assert/strict';
import { loginForPath, portalForRole, roleCanAccess, roleRequirementForPath } from '../src/lib/role-access.js';

const portalCases = [
  ['/admin/fees', 'SCHOOL_ADMIN'],
  ['/accounting/fees', 'BURSAR'],
  ['/teacher/results', 'TEACHER'],
  ['/parent/invoices', 'PARENT'],
  ['/schoolbase-admin/audit', 'PLATFORM_ADMIN'],
  ['/country-admin', 'COUNTRY_REP'],
  ['/country-admin/renewals', 'COUNTRY_REP'],
] as const;

for (const [path, allowedRole] of portalCases) {
  const requirement = roleRequirementForPath(path);
  assert.equal(roleCanAccess(requirement, allowedRole), true, `${allowedRole} should access ${path}`);
  for (const deniedRole of ['SCHOOL_ADMIN', 'BURSAR', 'TEACHER', 'PARENT', 'STUDENT', 'PLATFORM_ADMIN', 'COUNTRY_REP']) {
    if (deniedRole !== allowedRole) {
      assert.equal(roleCanAccess(requirement, deniedRole), false, `${deniedRole} must not access ${path}`);
    }
  }
}

assert.equal(roleCanAccess(roleRequirementForPath('/api/bursar/overview'), 'BURSAR'), true);
assert.equal(roleCanAccess(roleRequirementForPath('/api/bursar/overview'), 'SCHOOL_ADMIN'), false);
assert.equal(roleCanAccess(roleRequirementForPath('/api/bursar/admin/expense-approvals'), 'SCHOOL_ADMIN'), true);
assert.equal(roleCanAccess(roleRequirementForPath('/api/bursar/admin/expense-approvals'), 'BURSAR'), false);
assert.equal(roleCanAccess(roleRequirementForPath('/api/bursar/admin/expense-approvals/expense-1/post', 'PATCH'), 'SCHOOL_ADMIN'), true);
assert.equal(roleCanAccess(roleRequirementForPath('/api/bursar/admin/expense-approvals/expense-1/post', 'PATCH'), 'BURSAR'), false);
assert.equal(roleCanAccess(roleRequirementForPath('/api/bursar/admin/expense-approvals/expense-1/post', 'POST'), 'SCHOOL_ADMIN'), false);
assert.equal(roleCanAccess(roleRequirementForPath('/api/bursar/admin/overview'), 'SCHOOL_ADMIN'), false);
assert.equal(roleCanAccess(roleRequirementForPath('/api/teacher/school'), 'TEACHER'), true);
assert.equal(roleCanAccess(roleRequirementForPath('/api/teacher/school'), 'SCHOOL_ADMIN'), false);
assert.equal(roleCanAccess(roleRequirementForPath('/api/admin/students/data'), 'SCHOOL_ADMIN'), true);
assert.equal(roleCanAccess(roleRequirementForPath('/api/admin/students/data'), 'TEACHER'), false);
assert.equal(roleCanAccess(roleRequirementForPath('/api/admin/invoices/invoice-1'), 'BURSAR'), true);
assert.equal(roleCanAccess(roleRequirementForPath('/api/admin/invoices/invoice-1'), 'PARENT'), false);
assert.equal(roleCanAccess(roleRequirementForPath('/api/admin/whatsapp/status'), 'BURSAR'), true);
assert.equal(roleCanAccess(roleRequirementForPath('/api/admin/whatsapp/status'), 'SCHOOL_ADMIN'), true);
assert.equal(roleCanAccess(roleRequirementForPath('/api/admin/whatsapp/status', 'POST'), 'BURSAR'), false);
assert.equal(roleCanAccess(roleRequirementForPath('/api/admin/verify', 'POST'), null), true);
assert.equal(roleCanAccess(roleRequirementForPath('/api/country-admin/overview'), 'COUNTRY_REP'), true);
assert.equal(roleCanAccess(roleRequirementForPath('/api/country-admin/overview'), 'PLATFORM_ADMIN'), false);
assert.equal(roleCanAccess(roleRequirementForPath('/country-admin/login'), null), true);
assert.equal(loginForPath('/country-admin'), '/login');
assert.equal(loginForPath('/schoolbase-admin'), '/login');
assert.equal(portalForRole('COUNTRY_REP'), '/country-admin');
assert.equal(roleCanAccess(roleRequirementForPath('/api/parent/login', 'POST'), null), true);
assert.equal(roleCanAccess(roleRequirementForPath('/staff'), 'STAFF'), true);
assert.equal(roleCanAccess(roleRequirementForPath('/api/staff/me'), 'STAFF'), true);
for (const role of ['STAFF', 'TEACHER', 'BURSAR']) {
  assert.equal(roleCanAccess(roleRequirementForPath('/employee/profile'), role), true, `${role} should update their own employee profile`);
  assert.equal(roleCanAccess(roleRequirementForPath('/api/staff/me', 'PUT'), role), true, `${role} should update their own profile API`);
}
assert.equal(roleCanAccess(roleRequirementForPath('/employee/profile'), 'SCHOOL_ADMIN'), false);
assert.equal(roleCanAccess(roleRequirementForPath('/staff/attendance'), 'STAFF'), true);
assert.equal(roleCanAccess(roleRequirementForPath('/api/staff/attendance/scan', 'POST'), 'STAFF'), true);
assert.equal(roleCanAccess(roleRequirementForPath('/api/staff/attendance/scan', 'POST'), 'SCHOOL_ADMIN'), false);
assert.equal(roleCanAccess(roleRequirementForPath('/admin/staff-attendance/stations'), 'SCHOOL_ADMIN'), true);
assert.equal(roleCanAccess(roleRequirementForPath('/admin/staff-attendance/stations'), 'STAFF'), false);
assert.equal(roleCanAccess(roleRequirementForPath('/admin/staff'), 'STAFF'), false);
assert.equal(roleCanAccess(roleRequirementForPath('/teacher'), 'STAFF'), false);
assert.equal(roleCanAccess(roleRequirementForPath('/accounting'), 'STAFF'), false);
assert.equal(portalForRole('STAFF'), '/staff');

console.log('Frontend role access tests passed');