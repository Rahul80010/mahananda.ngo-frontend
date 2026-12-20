import { DonationOrderResponse, verifyDonation, Donation } from './api';

export const DEFAULT_COMMISSION_RATES: Record<string, number> = {
  "Medical / Healthcare Support": 3,
  "Education / Student Support": 3,
  "Women & Family Support": 3,
  "Farmer Support": 3,
  "Animal / Veterinary Support": 3,
  "Environment / Social Projects": 3,
  "NGO / Social Organization": 3,
  "Business / Startup Support": 5,
  "Personal / Family Help": 3,
  "General Donation": 3,
};

export const CAUSE_OPTIONS = [
  { value: "General Donation", label: "General Donation (Direct Welfare Allocation)", emoji: "❤️" },
  { value: "Medical / Healthcare Support", label: "Medical / Healthcare Support", emoji: "🏥" },
  { value: "Education / Student Support", label: "Education / Student Support", emoji: "🎓" },
  { value: "Women & Family Support", label: "Women & Family Support", emoji: "👩" },
  { value: "Farmer Support", label: "Farmer Support", emoji: "👨‍🌾" },
  { value: "Animal / Veterinary Support", label: "Animal / Veterinary Support", emoji: "🐄" },
  { value: "Environment / Social Projects", label: "Environment / Social Projects", emoji: "🌱" },
  { value: "NGO / Social Organization", label: "NGO / Social Organization", emoji: "🤝" },
  { value: "Business / Startup Support", label: "Business / Startup Support", emoji: "🚀" },
  { value: "Personal / Family Help", label: "Personal / Family Help", emoji: "👨‍👩‍👧" },
];

interface RazorpayHandlerResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

interface RazorpayFailedResponse {
  error?: {
    description?: string;
    reason?: string;
  };
}

interface RazorpayInstance {
  open: () => void;
  on: (event: string, cb: (resp: RazorpayFailedResponse) => void) => void;
}

type RazorpayConstructor = new (options: Record<string, unknown>) => RazorpayInstance;

const getRazorpayWindow = () => window as Window & { Razorpay?: RazorpayConstructor };

export const createMockPaymentId = (): string => `pay_mock_${Date.now().toString(36)}`;

export const loadRazorpayScript = (): Promise<boolean> => {
  if (typeof window !== 'undefined' && getRazorpayWindow().Razorpay) {
    return Promise.resolve(true);
  }
  return new Promise((resolve) => {
    const existing = document.querySelector('script[src="https://checkout.razorpay.com/v1/checkout.js"]');
    if (existing) {
      if (getRazorpayWindow().Razorpay) {
        resolve(true);
        return;
      }
      existing.addEventListener('load', () => resolve(true));
      existing.addEventListener('error', () => resolve(false));
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export interface RazorpayLaunchParams {
  order: DonationOrderResponse;
  campaignName: string;
  causeType: string;
  donorName: string;
  email: string;
  phone: string;
  onVerifying?: () => void;
  onSuccess: (result: { donation: Donation; campaignName?: string; paymentId: string }) => void;
  onFailure: (message: string) => void;
  onDismiss?: () => void;
}

export const openRazorpayCheckout = async ({
  order,
  campaignName,
  causeType,
  donorName,
  email,
  phone,
  onVerifying,
  onSuccess,
  onFailure,
  onDismiss,
}: RazorpayLaunchParams): Promise<void> => {
  const keyId = order.razorpayKeyId;
  if (!keyId) {
    onFailure('Razorpay key is not configured on the server.');
    return;
  }

  const scriptLoaded = await loadRazorpayScript();
  const RazorpayCtor = typeof window !== 'undefined' ? getRazorpayWindow().Razorpay : undefined;
  if (!scriptLoaded || !RazorpayCtor) {
    onFailure('Failed to load Razorpay payment gateway. Please check your internet connection and try again.');
    return;
  }

  let handled = false;

  const options: Record<string, unknown> = {
    key: keyId,
    amount: order.amountInPaise ?? Math.round(order.totalPayableAmount * 100),
    currency: order.currency || 'INR',
    name: 'Mahananda Foundation',
    description: `Donation for ${campaignName}`.slice(0, 255),
    order_id: order.orderId,
    prefill: {
      name: donorName.trim(),
      email: email.trim(),
      contact: phone.trim(),
    },
    notes: {
      donationId: order.donationId,
      campaignName: campaignName.slice(0, 120),
      causeType,
    },
    theme: {
      color: '#0d9488',
    },
    modal: {
      ondismiss: () => {
        if (!handled) {
          onDismiss?.();
        }
      },
    },
    handler: async (response: RazorpayHandlerResponse) => {
      handled = true;
      onVerifying?.();
      try {
        const result = await verifyDonation({
          donationId: order.donationId,
          orderId: response.razorpay_order_id || order.orderId,
          paymentId: response.razorpay_payment_id,
          razorpayOrderId: response.razorpay_order_id,
          razorpayPaymentId: response.razorpay_payment_id,
          razorpaySignature: response.razorpay_signature,
        });

        if (result.success) {
          onSuccess({
            donation: result.donation,
            campaignName: result.campaignName || campaignName,
            paymentId: result.donation?.paymentId || response.razorpay_payment_id,
          });
        } else {
          onFailure('Payment verification failed.');
        }
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Payment verification failed. Please contact support if amount was debited.';
        onFailure(message);
      }
    },
  };

  const rzp = new RazorpayCtor(options);
  rzp.on('payment.failed', (resp: RazorpayFailedResponse) => {
    if (!handled) {
      handled = true;
      onFailure(resp?.error?.description || resp?.error?.reason || 'Payment failed. Please try again.');
    }
  });
  rzp.open();
};

export const buildThankYouUrl = ({
  amount,
  donorName,
  campaignName,
  orderId,
  paymentId,
  anonymous,
  commissionRate,
  commissionAmount,
  beneficiaryAmount,
  supportHelpbankAmount,
  totalPayableAmount,
}: {
  amount: number;
  donorName: string;
  campaignName: string;
  orderId: string;
  paymentId: string;
  anonymous: boolean;
  commissionRate: number;
  commissionAmount: number;
  beneficiaryAmount: number;
  supportHelpbankAmount: number;
  totalPayableAmount: number;
}): string => {
  const params = new URLSearchParams({
    amount: String(amount),
    donorName,
    campaignName,
    orderId,
    paymentId,
    anonymous: String(anonymous),
    commissionRate: String(commissionRate),
    commissionAmount: String(commissionAmount),
    beneficiaryAmount: String(beneficiaryAmount),
    supportHelpbankAmount: String(supportHelpbankAmount),
    totalPayableAmount: String(totalPayableAmount),
  });
  return `/thank-you?${params.toString()}`;
};
