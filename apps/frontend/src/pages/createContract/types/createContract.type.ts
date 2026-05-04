export type SelectOption = {
  label: string;
  value: string | number;
};

export type CreateContractFormValues = {
  categoryId: number | '';
  title: string;
  investmentAmount: number | '';
  city: SelectOption | null;
  description: string;
  financialModel: File | null;
  businessPlan: File | null;
  projectPresentation: File | null;
};
