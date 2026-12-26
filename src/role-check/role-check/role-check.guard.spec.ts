import { RoleCheckGuard } from './role-check.guard.js';

describe('RoleCheckGuard', () => {
  it('should be defined', () => {
    expect(new RoleCheckGuard()).toBeDefined();
  });
});
