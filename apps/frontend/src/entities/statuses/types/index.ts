export type Status = {
  id: number;
  color?: string;
  name?: string;
  icon?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

// Matches backend CreateRoleDto
export type CreateStatusDto = {
  description?: string;
  isActive?: boolean;
};

// Matches backend UpdateRoleDto
export type UpdateStatusDto = {
  description?: string;
  isActive?: boolean;
};
