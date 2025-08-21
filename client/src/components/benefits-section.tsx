import { Truck, Building, TrendingUp, CheckCircle } from "lucide-react";

const benefitsData = [
  {
    icon: Truck,
    title: "สำหรับ Supplier",
    color: "bg-brand-green",
    benefits: [
      "รับเงินทันที ไม่ต้องรอ 30-90 วัน",
      "เพิ่มกระแสเงินสดในการดำเนินงาน",
      "ต้นทุนทางการเงินต่ำกว่าสินเชื่อ",
      "ไม่มีหลักประกัน ไม่มีค้ำประกัน",
      "ขยายธุรกิจได้เร็วขึ้น"
    ]
  },
  {
    icon: Building,
    title: "สำหรับ Buyer",
    color: "bg-brand-blue",
    benefits: [
      "ได้ส่วนลดจาก Early Payment",
      "Supplier มีสภาพคล่องดีขึ้น",
      "ความสัมพันธ์กับ Supplier แข็งแกร่ง",
      "ลดความเสี่ยงในห่วงโซ่อุปทาน",
      "ไม่ต้องจ่ายเงินล่วงหน้า"
    ]
  },
  {
    icon: TrendingUp,
    title: "สำหรับ Investor",
    color: "bg-brand-teal",
    benefits: [
      "ผลตอบแทนสูงแบบคงที่",
      "ความเสี่ยงต่ำ มี Buyer รับประกัน",
      "ระยะเวลาลงทุนสั้น 30-90 วัน",
      "สภาพคล่องสูง ขายต่อได้",
      "ดิเวอร์สิฟายการลงทุน"
    ]
  }
];

export default function BenefitsSection() {
  return (
    <section className="py-20 bg-gradient-subtle" id="benefits">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold mb-6 text-brand-gray">
            ผลประโยชน์สำหรับทุกฝ่าย
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Selfmade Finance สร้างความได้เปรียบให้กับทุกคนในห่วงโซ่อุปทาน
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {benefitsData.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <div 
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow animate-fade-in"
                style={{ animationDelay: `${index * 200}ms` }}
                data-testid={`benefits-${index}`}
              >
                <div className="text-center mb-8">
                  <div className={`${category.color} p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4`}>
                    <IconComponent className="text-white w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-brand-gray">{category.title}</h3>
                </div>
                
                <ul className="space-y-4">
                  {category.benefits.map((benefit, benefitIndex) => (
                    <li 
                      key={benefitIndex}
                      className="flex items-center space-x-3"
                      data-testid={`benefit-${index}-${benefitIndex}`}
                    >
                      <CheckCircle className={`${category.color === 'bg-brand-green' ? 'text-brand-green' : category.color === 'bg-brand-blue' ? 'text-brand-blue' : 'text-brand-teal'} w-5 h-5 flex-shrink-0`} />
                      <span className="text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
