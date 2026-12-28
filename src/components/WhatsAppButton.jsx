// src/components/WhatsAppButton.jsx
import { FaWhatsapp } from "react-icons/fa";

const PHONE = "919148721299"; // 91 = India country code
const MESSAGE = "Hi Phozt! I'm interested in your services. Please share the details and pricing.";

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${PHONE}?text=${encodeURIComponent(MESSAGE)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-20 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-b from-[#5ff777] to-[#25c43a] text-white shadow-lg transition-transform hover:scale-105"
    >
      <FaWhatsapp size={34} />
    </a>
  );
}