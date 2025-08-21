import { Zap, Percent, Smartphone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Zap,
    title: "รับเงินทันที ภายใน 24 ชั่วโมง",
    description: "อัปโหลดใบกำกับภาษี รับเงินสดทันที ไม่ต้องรอนาน",
    color: "bg-brand-green"
  },
  {
    icon: Percent,
    title: "ต้นทุนต่ำกว่าสินเชื่อธนาคาร",
    description: "ค่าธรรมเนียมแค่ 1-3% ต่อเดือน ถูกกว่าสินเชื่อธนาคารเดิม",
    color: "bg-brand-blue"
  },
  {
    icon: Smartphone,
    title: "ดิจิทัล 100% ไม่มีเอกสาร",
    description: "ทำทุกอย่างผ่านแอปฯ ไม่ต้องไปธนาคาร ไม่ต้องเซ็นเอกสาร",
    color: "bg-brand-teal"
  }
];

export default function SolutionSection() {
  return (
    <section className="py-20 bg-white" id="solution">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="animate-fade-in">
            <h2 className="text-4xl font-bold mb-6 text-brand-gray">
              <span className="text-brand-blue">Selfmade Finance</span><br />
              เปลี่ยนเกมธุรกิจคุณ
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Supply Chain Finance ดิจิทัลที่ช่วยให้คุณขายใบกำกับภาษีให้กับนักลงทุน 
              รับเงินสดทันที โดยไม่ต้องรอ 30-90 วัน
            </p>

            <div className="space-y-6 mb-8">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <div 
                    key={index}
                    className="flex items-start space-x-4"
                    data-testid={`solution-feature-${index}`}
                  >
                    <div className={`${feature.color} p-2 rounded-full flex-shrink-0 mt-1`}>
                      <IconComponent className="text-white w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-2">{feature.title}</h4>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <Button 
              className="bg-gradient-brand text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-lg transition-all duration-300"
              data-testid="solution-learn-more"
            >
              <ArrowRight className="mr-2 h-5 w-5" />
              เรียนรู้เพิ่มเติม
            </Button>
          </div>

          <div className="relative animate-fade-in">
            <img 
              src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Digital finance platform interface" 
              className="rounded-xl shadow-2xl w-full h-auto" 
            />
            
            <div className="absolute -top-6 -right-6 bg-white p-4 rounded-lg shadow-lg">
              <div className="text-center">
                <p className="text-brand-green font-bold text-2xl">24 ชม.</p>
                <p className="text-gray-600 text-sm">รับเงินเร็วสุด</p>
              </div>
            </div>
            
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-lg">
              <div className="text-center">
                <p className="text-brand-blue font-bold text-2xl">1-3%</p>
                <p className="text-gray-600 text-sm">ค่าธรรมเนียม/เดือน</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
