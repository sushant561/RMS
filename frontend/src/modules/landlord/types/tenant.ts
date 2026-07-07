export type TenantGender = "male" | "female";

export interface Tenant {
  id: string;
  fullName: string;
  phone: string;
  alternatePhone: string;
  moveInDate: string;
  defaultDueDate: number;
  aadhaarNumber: string;
  fatherName: string;
  gender: TenantGender;
}

export interface TenantWithContext extends Tenant {
  propertyId: string;
  propertyName: string;
  roomNumber: string;
}

export interface PropertyTenantGroup {
  propertyId: string;
  propertyName: string;
  tenants: TenantWithContext[];
}
