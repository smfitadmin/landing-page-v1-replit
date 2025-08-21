import { Clock, Percent, AlertTriangle, FileText, Handshake, TrendingDown } from "lucide-react";

const painPoints = [
  {
    icon: Clock,
    title: "รอเงินนาน 30-90 วัน",
    description: "รอเงินจากลูกค้าเป็นเดือน ๆ ขณะที่ต้องจ่ายค่าใช้จ่ายประจำทุกวัน ทำให้ขาดสภาพคล่องในการดำเนินธุรกิจ"
  },
  {
    icon: Percent,
    title: "ดอกเบี้ยสูงจากธนาคาร",
    description: "กู้เงินจากธนาคารด้วยดอกเบี้ยสูง หรือใช้บัตรเครดิต ทำให้ต้นทุนทางการเงินเพิ่มขึ้นอย่างมาก"
  },
  {
    icon: AlertTriangle,
    title: "ขาดสภาพคล่อง",
    description: "ไม่มีเงินทุนหมุนเวียนเพียงพอ ทำให้พลาดโอกาสในการขยายธุรกิจ หรือรับออเดอร์ใหม่ ๆ"
  },
  {
    icon: FileText,
    title: "เอกสารยุ่งยาก",
    description: "ขั้นตอนการขอสินเชื่อซับซ้อน เอกสารเยอะ ใช้เวลานาน ไม่เหมาะกับการดำเนินธุรกิจที่รวดเร็ว"
  },
  {
    icon: Handshake,
    title: "ความสัมพันธ์กับ Buyer",
    description: "การขอเงินล่วงหน้าจาก Buyer อาจส่งผลต่อความสัมพันธ์ทางธุรกิจ และอำนาจต่อรองในอนาคต"
  },
  {
    icon: TrendingDown,
    title: "การเติบโตล่าช้า",
    description: "ขาดเงินทุนในการลงทุนขยายธุรกิจ ซื้ออุปกรณ์ใหม่ หรือเพิ่มสินค้าคงคลัง ทำให้เติบโตได้ช้า"
  }
];

export default function PainPointsSection() {
  return (
    <section className="py-20 bg-light-gray" id="painpoints">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold mb-6 text-brand-gray">
            ปัญหาที่ผู้ประกอบการเจอทุกวัน
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Supply Chain Finance จาก Selfmade Finance จะช่วยแก้ปัญหาเหล่านี้ให้คุณ
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {painPoints.map((point, index) => {
            const IconComponent = point.icon;
            return (
              <div 
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
                data-testid={`pain-point-${index}`}
              >
                <div className="bg-red-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                  <IconComponent className="text-red-500 w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-brand-gray">{point.title}</h3>
                <p className="text-gray-600 leading-relaxed">{point.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
