import { Rocket, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FinalCTASection() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 bg-gradient-brand text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-20"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
        <div className="animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            อย่าปล่อยให้เงินของคุณติดค้าง
          </h2>
          <p className="text-xl lg:text-2xl mb-8 opacity-90 max-w-4xl mx-auto leading-relaxed">
            เริ่มใช้ Supply Chain Finance วันนี้ รับเงินทันที เพิ่มสภาพคล่อง 
            และขยายธุรกิจไปสู่ระดับถัดไป
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
            <Button 
              onClick={scrollToContact}
              className="bg-white text-brand-blue px-10 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transition-colors shadow-lg"
              data-testid="final-cta-start"
            >
              <Rocket className="mr-2 h-5 w-5" />
              เริ่มต้นใช้งานทันที
            </Button>
            <Button 
              onClick={scrollToContact}
              variant="outline"
              className="border-2 border-white text-white px-10 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-brand-blue transition-colors"
              data-testid="final-cta-call"
            >
              <Phone className="mr-2 h-5 w-5" />
              นัดคุยกับผู้เชี่ยวชาญ
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center" data-testid="final-stat-1">
              <div className="text-3xl font-bold mb-2">24 ชม.</div>
              <p className="opacity-90">รับเงินเร็วที่สุด</p>
            </div>
            <div className="text-center" data-testid="final-stat-2">
              <div className="text-3xl font-bold mb-2">1-3%</div>
              <p className="opacity-90">ค่าธรรมเนียมต่อเดือน</p>
            </div>
            <div className="text-center" data-testid="final-stat-3">
              <div className="text-3xl font-bold mb-2">0 บาท</div>
              <p className="opacity-90">ค่าธรรมเนียมแรกเข้า</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
