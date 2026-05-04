export type ProfileFormValues = {
    photo: File | string;
    firstName: string;
    lastName: string;
    patronimic: string;
    email: string;
    phone: string;
  };
  
export type OfferStatus = 'active' | 'draft' | 'paused' | 'closed';
  
export type PartnerOfferCard = {
    id: number;
    title: string;
    direction: string;
    status: OfferStatus;
    proposalsCount: number;
    responsesCount: number;
    updatedAt: string;
  };