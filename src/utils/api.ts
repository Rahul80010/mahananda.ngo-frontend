export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://mahananda-ngo-backend.vercel.app/api';

export interface Campaign {
  _id: string;
  name: string;
  slug: string;
  description: string;
  story: string;
  category: 'Medical' | 'Education' | 'Emergency' | 'Child Care' | 'Animal Care' | 'Disaster Relief';
  targetAmount: number;
  raisedAmount: number;
  progress: number;
  images: string[];
  documents: { name: string; url: string }[];
  status: 'draft' | 'active' | 'archived';
  featured: boolean;
  startDate: string;
  endDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Donation {
  _id: string;
  campaignId: string;
  donorName: string;
  email: string;
  phone: string;
  amount: number;
  paymentId?: string;
  orderId: string;
  status: 'pending' | 'success' | 'failed';
  anonymous: boolean;
  causeType?: string;
  commissionRate?: number;
  commissionAmount?: number;
  beneficiaryAmount?: number;
  supportHelpbankAmount?: number;
  totalPayableAmount?: number;
  createdAt: string;
}

export interface DonationOrderResponse {
  donationId: string;
  orderId: string;
  razorpayKeyId?: string | null;
  paymentSessionId: string | null;
  environment: 'sandbox' | 'production';
  amount: number;
  amountInPaise?: number;
  currency: string;
  gateway?: 'razorpay' | 'cashfree' | 'mock';
  campaignName?: string;
  isMock: boolean;
  totalPayableAmount: number;
  commissionRate: number;
  commissionAmount: number;
  beneficiaryAmount: number;
  supportHelpbankAmount: number;
}

// Fetch campaigns with optional query parameters
export const fetchCampaigns = async (params?: {
  category?: string;
  search?: string;
  featured?: boolean;
  status?: string;
}): Promise<Campaign[]> => {
  const query = new URLSearchParams();
  if (params?.category) query.append('category', params.category);
  if (params?.search) query.append('search', params.search);
  if (params?.featured) query.append('featured', String(params.featured));
  if (params?.status) query.append('status', params.status);

  const res = await fetch(`${API_BASE_URL}/campaigns?${query.toString()}`, {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Failed to fetch campaigns');
  return res.json();
};

// Fetch campaign details by slug
export const fetchCampaignBySlug = async (
  slug: string
): Promise<{ campaign: Campaign; recentDonors: Donation[] }> => {
  const res = await fetch(`${API_BASE_URL}/campaigns/slug/${slug}`, {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`Failed to fetch campaign for slug: ${slug}`);
  return res.json();
};

// Create a payment order in Razorpay (or simulator)
export const createDonationOrder = async (data: {
  campaignId?: string;
  campaignSlug?: string;
  donorName: string;
  email: string;
  phone: string;
  amount: number;
  anonymous: boolean;
  causeType: string;
  supportHelpbankAmount: number;
  frequency?: 'one-time' | 'monthly';
  returnOrigin?: string;
}): Promise<DonationOrderResponse> => {
  const res = await fetch(`${API_BASE_URL}/donations/create-order`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to create donation order');
  }
  return res.json();
};

// Verify Razorpay payment status on backend
export const verifyDonation = async (data: {
  donationId?: string;
  orderId?: string;
  paymentId?: string;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  razorpaySignature?: string;
}): Promise<{ success: boolean; donation: Donation; campaignName?: string }> => {
  const res = await fetch(`${API_BASE_URL}/donations/verify`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    const err = new Error(errorData.message || 'Failed to verify donation') as Error & { status?: string };
    err.status = errorData.status;
    throw err;
  }
  return res.json();
};

// Fetch commission rates
export const fetchCommissionRates = async (): Promise<Record<string, number>> => {
  try {
    const res = await fetch(`${API_BASE_URL}/commission-rates`, { cache: 'no-store' });
    if (!res.ok) return {};
    return res.json();
  } catch (error) {
    console.error('Error fetching commission rates:', error);
    return {};
  }
};

// Fetch CMS configurations by key
export const fetchCMSContent = async (key: string): Promise<any> => {
  try {
    const res = await fetch(`${API_BASE_URL}/cms/${key}`, {
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.value;
  } catch (error) {
    console.error(`Error fetching CMS key ${key}:`, error);
    return null;
  }
};

export interface HelpRequestPayload {
  name: string;
  phone: string;
  email: string;
  city: string;
  category: string;
  amountNeeded: number;
  title: string;
  story: string;
  documents?: { name: string; url: string }[];
  images?: string[];
  beneficiaryRelation?: string;
}

// Upload document or image (Public)
export const uploadPublicFile = async (file: File): Promise<{ url: string; originalName: string }> => {
  const formData = new FormData();
  formData.append('file', file);

  const res = await fetch(`${API_BASE_URL}/upload-public`, {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || 'File upload failed');
  }

  const data = await res.json();
  return {
    url: data.url,
    originalName: data.originalName || file.name,
  };
};

// Submit Help Request application
export const submitHelpRequest = async (payload: HelpRequestPayload): Promise<any> => {
  const res = await fetch(`${API_BASE_URL}/help-requests`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to submit help request');
  }

  return res.json();
};
