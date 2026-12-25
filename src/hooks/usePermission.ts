import { type IUser } from "../store";

export const usePermission = () => {
  const allowedUsers = ["admin", "manager"];

  const _hasPermission = (user: IUser | null) => {
    if (user) return allowedUsers.includes(user.role);
    return false;
  };

  return {
    isAllowed: _hasPermission,
  };
};
