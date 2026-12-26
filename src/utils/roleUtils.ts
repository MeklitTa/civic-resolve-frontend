import type { UserRole } from '../types/auth';

export const getDashboardPath = (role: UserRole): string => {
  switch (role) {
    case 'CITIZEN':
      return '/citizen';

    case 'COMPLAINT_OFFICER':
      return '/officer';

    case 'DEPARTMENT_STAFF':
      return '/staff';

    case 'ADMIN':
      return '/admin';

    default:
      return '/login';
  }
};