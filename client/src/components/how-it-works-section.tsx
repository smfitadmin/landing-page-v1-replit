import { ArrowRight, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  {
    number: "1",
    title: "อัปโหลดใบกำกับภาษี",
    description: "อัปโหลดใบกำกับภาษีที่ยังไม่ครบกำหนดชำระผ่านแอปฯ หรือเว็บไซต์ของเรา"
  },
  {
    number: "2",
    title: "ตรวจสอบและประเมิน",
    description: "ระบบ AI ตรวจสอบความถูกต้องและประเมินราคาขายใบกำกับภาษีให้คุณ"
  },
  {
    number: "3",
    title: "จับคู่กับนักลงทุน",
    description: "ระบบจับคู่ใบกำกับภาษีของคุณกับนักลงทุนที่สนใจในราคาที่เหมาะสม"
  },
  {
    number: "4",
    title: "รับเงินทันที",
    description: "เมื่อนักลงทุนตกลงซื้อ คุณจะได้รับเงินโอนเข้าบัญชีภายใน 24 ชั่วโมง"
  }
];

export default function HowItWorksSection() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 bg-white" id="process">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold mb-6 text-brand-gray">
            วิธีการทำงาน เข้าใจง่าย
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            แค่ 4 ขั้นตอนง่าย ๆ คุณก็สามารถเปลี่ยนใบกำกับภาษีเป็นเงินสดได้ทันที
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="text-center relative animate-fade-in"
              style={{ animationDelay: `${index * 150}ms` }}
              data-testid={`step-${index}`}
            >
              <div className="bg-gradient-brand p-6 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                {step.number}
              </div>
              <h3 className="text-xl font-semibold mb-4 text-brand-gray">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed">{step.description}</p>
              
              {/* Connection arrow for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gray-200 -translate-x-12 -z-10">
                  <div className="absolute right-0 top-1/2 transform -translate-y-1/2">
                    <ArrowRight className="text-brand-blue w-5 h-5" />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button 
            onClick={scrollToContact}
            className="bg-gradient-brand text-white px-10 py-4 rounded-lg font-semibold text-lg hover:shadow-lg transition-all duration-300"
            data-testid="start-process-button"
          >
            <Rocket className="mr-2 h-5 w-5" />
            เริ่มต้นใช้งานทันที
          </Button>
        </div>
      </div>
    </section>
  );
}
