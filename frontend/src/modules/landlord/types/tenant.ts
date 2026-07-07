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
