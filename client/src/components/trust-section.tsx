import { Shield, University, ShieldQuestion, Star } from "lucide-react";

const statistics = [
  { value: "1,000+", label: "รายการทำธุรกรรม" },
  { value: "500M+", label: "มูลค่าการทำธุรกรรม (บาท)" },
  { value: "24", label: "ชั่วโมงเฉลี่ยในการรับเงิน" },
  { value: "98%", label: "ความพึงพอใจของลูกค้า" }
];

const testimonials = [
  {
    initial: "ก",
    name: "คุณกิตติ ประดิษฐ์",
    position: "ผู้จัดการ บริษัท ABC จำกัด",
    content: "เมื่อก่อนต้องรอเงินจากลูกค้า 60 วัน ตอนนี้ใช้ Selfmade Finance รับเงินทันที ช่วยให้ธุรกิจเราขยายตัวได้เร็วขึ้นมาก",
    rating: 5
  },
  {
    initial: "น",
    name: "คุณนิรันดร์ วงศ์ไผท",
    position: "ประธาน บริษัท XYZ จำกัด",
    content: "ขั้นตอนง่ายมาก ไม่ซับซ้อนเหมือนธนาคาร และค่าธรรมเนียมก็ถูกกว่าสินเชื่อเดิมที่เราใช้อยู่ ประหยัดต้นทุนได้มาก",
    rating: 5
  },
  {
    initial: "ส",
    name: "คุณสมชาย เจริญสุข",
    position: "กรรมการ บริษัท DEF จำกัด",
    content: "การลงทุนใน Supply Chain Finance ของ Selfmade ให้ผลตอบแทนดี มีความเสี่ยงต่ำ และสามารถดิเวอร์สิฟายพอร์ตได้ดี",
    rating: 5
  }
];

const securityFeatures = [
  {
    icon: Shield,
    title: "SSL 256-bit Encryption",
    description: "ข้อมูลของคุณได้รับการเข้ารหัสอย่างปลอดภัย",
    color: "bg-brand-blue"
  },
  {
    icon: University,
    title: "ได้รับใบอนุญาตจาก ธปท.",
    description: "ดำเนินธุรกิจภายใต้การควบคุมของธนาคารแห่งประเทศไทย",
    color: "bg-brand-green"
  },
  {
    icon: ShieldQuestion,
    title: "PDPA Compliant",
    description: "เป็นไปตามกฎหมายคุ้มครองข้อมูลส่วนบุคคล",
    color: "bg-brand-teal"
  }
];

export default function TrustSection() {
  return (
    <section className="py-20 bg-gradient-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold mb-6 text-brand-gray">
            ความน่าเชื่อถือที่พิสูจน์ได้
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            ตัวเลขและข้อมูลที่แสดงถึงความสำเร็จและความน่าเชื่อถือของ Selfmade Finance
          </p>
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {statistics.map((stat, index) => (
            <div 
              key={index}
              className="text-center bg-white p-8 rounded-xl shadow-lg animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
              data-testid={`statistic-${index}`}
            >
              <div className="text-4xl font-bold text-brand-blue mb-2">{stat.value}</div>
              <p className="text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg animate-fade-in"
              style={{ animationDelay: `${index * 150}ms` }}
              data-testid={`testimonial-${index}`}
            >
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-brand rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                  {testimonial.initial}
                </div>
                <div>
                  <h4 className="font-semibold text-brand-gray">{testimonial.name}</h4>
                  <p className="text-gray-600 text-sm">{testimonial.position}</p>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed italic mb-4">
                "{testimonial.content}"
              </p>
              <div className="flex items-center">
                <div className="flex text-yellow-400">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-gray-600 text-sm ml-2">{testimonial.rating}.0</span>
              </div>
            </div>
          ))}
        </div>

        {/* Security & Compliance */}
        <div className="bg-white p-8 rounded-xl shadow-lg animate-fade-in">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-brand-gray mb-4">ความปลอดภัยระดับธนาคาร</h3>
            <p className="text-gray-600">ได้รับการรับรองและควบคุมโดยหน่วยงานที่เกี่ยวข้อง</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 items-center">
            {securityFeatures.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div 
                  key={index}
                  className="text-center"
                  data-testid={`security-feature-${index}`}
                >
                  <div className={`${feature.color} p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4`}>
                    <IconComponent className="text-white w-8 h-8" />
                  </div>
                  <h4 className="font-semibold mb-2">{feature.title}</h4>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
