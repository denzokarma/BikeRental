export interface BookingData {
  userName: string;
  phoneNumber: string;
  bikeName: string;
  startDate: string;
  endDate: string;
  additionalRequirements?: string;
}

export function generateWhatsAppLink(bookingData: BookingData): string {
  // Business WhatsApp number - replace with actual business phone
  const phoneNumber = import.meta.env.VITE_BUSINESS_PHONE || "917001018156";
  
  const message = `Hi! I want to book ${bookingData.bikeName} from ${bookingData.startDate} to ${bookingData.endDate}. My name is ${bookingData.userName}. Phone: ${bookingData.phoneNumber}. ${bookingData.additionalRequirements ? `Additional requirements: ${bookingData.additionalRequirements}` : ''} Kindly assist.`;
  
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
}

export function openWhatsApp(bookingData: BookingData): void {
  const whatsappUrl = generateWhatsAppLink(bookingData);
  window.open(whatsappUrl, '_blank');
}
