import { Role } from '../enum/role.enum';

export interface RequestWithUser extends Request {
  user: {
    id: string;
    role: Role;
  };
}
