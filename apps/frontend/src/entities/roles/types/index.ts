export type Role = {
  id: number;
  name: string;
  description?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

// Matches backend CreateRoleDto
export type CreateRoleDto = {
  name: string;
  description?: string;
  isActive?: boolean;
};

// Matches backend UpdateRoleDto
export type UpdateRoleDto = {
  name?: string;
  description?: string;
  isActive?: boolean;
};
