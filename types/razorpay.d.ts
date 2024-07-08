declare module 'razorpay' {
    interface RazorpayOptions {
      key_id: string;
      key: string;
      subscription_id: string;
      name: string;
      description: string;
      image?: string;
      handler: (response: RazorpayResponse) => void;
      prefill?: {
        name: string;
        email: string;
        contact: string;
      };
      notes?: {
        address: string;
      };
      theme?: {
        color: string;
      };
    }
  
    interface RazorpayResponse {
      razorpay_payment_id: string;
      razorpay_subscription_id: string;
      razorpay_signature: string;
    }
  
    class Razorpay {
      constructor(options: RazorpayOptions);
      open(): void;
    }
  
    export = Razorpay;
  }
  