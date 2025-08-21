import { Facebook, Linkedin } from "lucide-react";
import Logo from "./logo";

const services = [
  "Supply Chain Finance",
  "Invoice Financing", 
  "Trade Finance",
  "Working Capital"
];

const contactInfo = [
  { icon: "phone", text: "02-123-4567" },
  { icon: "email", text: "info@selfmade.finance" },
  { icon: "location", text: "123 ถนนสีลม แขวงสีลม เขตบางรัก กรุงเทพฯ 10500" }
];

const legalLinks = [
  "เงื่อนไขการใช้งาน",
  "นโยบายความเป็นส่วนตัว", 
  "คำถามที่พบบ่อย"
];

export default function Footer() {
  return (
    <footer className="bg-brand-gray text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-4 gap-8 mb-12">
          <div className="lg:col-span-2">
            <Logo 
              variant="full" 
              className="h-10 w-auto mb-6 brightness-0 invert" 
              alt="Selfmade Finance Logo"
            />
            <p className="text-gray-300 leading-relaxed mb-6 max-w-md">
              Digital Supply Chain Finance for SMEs 
              ปลดล็อกกระแสเงินสด ลดต้นทุนทางการเงิน เพิ่มสภาพคล่องให้ธุรกิจเติบโตอย่างยั่งยืน
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="bg-white bg-opacity-20 p-3 rounded-lg hover:bg-opacity-30 transition-colors"
                data-testid="social-facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="bg-white bg-opacity-20 p-3 rounded-lg hover:bg-opacity-30 transition-colors"
                data-testid="social-line"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63.349 0 .631.285.631.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.628-.629.628M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.070 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/>
                </svg>
              </a>
              <a 
                href="#" 
                className="bg-white bg-opacity-20 p-3 rounded-lg hover:bg-opacity-30 transition-colors"
                data-testid="social-linkedin"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6">บริการ</h4>
            <ul className="space-y-3 text-gray-300">
              {services.map((service, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="hover:text-white transition-colors"
                    data-testid={`service-link-${index}`}
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6">ติดต่อเรา</h4>
            <ul className="space-y-3 text-gray-300">
              {contactInfo.map((info, index) => (
                <li key={index} className="flex items-center space-x-2">
                  {info.icon === 'phone' && (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                  )}
                  {info.icon === 'email' && (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                  )}
                  {info.icon === 'location' && (
                    <svg className="w-4 h-4 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                  )}
                  <span>{info.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-600 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300 text-sm">
              © 2024 Selfmade Finance. สงวนลิขสิทธิ์.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              {legalLinks.map((link, index) => (
                <a 
                  key={index}
                  href="#" 
                  className="text-gray-300 hover:text-white text-sm transition-colors"
                  data-testid={`legal-link-${index}`}
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
