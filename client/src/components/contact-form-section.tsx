import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

const contactFormSchema = z.object({
  name: z.string().min(2, "กรุณากรอกชื่อ-นามสกุล").max(100, "ชื่อยาวเกินไป"),
  email: z.string().email("กรุณากรอกอีเมลที่ถูกต้อง"),
  phone: z.string().min(10, "กรุณากรอกเบอร์โทรศัพท์ให้ถูกต้อง").max(15, "เบอร์โทรศัพท์ยาวเกินไป"),
  company: z.string().min(2, "กรุณากรอกชื่อบริษัท").max(100, "ชื่อบริษัทยาวเกินไป"),
  businessType: z.string().optional(),
  monthlyRevenue: z.string().optional(),
  message: z.string().max(1000, "ข้อความยาวเกินไป").optional(),
  privacy: z.boolean().refine(val => val === true, "กรุณายอมรับเงื่อนไขการใช้งาน")
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export default function ContactFormSection() {
  const { toast } = useToast();
  
  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      businessType: "",
      monthlyRevenue: "",
      message: "",
      privacy: false,
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: Omit<ContactFormData, 'privacy'>) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "ส่งข้อมูลสำเร็จ",
        description: data.message,
      });
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "เกิดข้อผิดพลาด",
        description: error.message || "กรุณาลองใหม่อีกครั้ง",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactFormData) => {
    const { privacy, ...submitData } = data;
    contactMutation.mutate(submitData);
  };

  return (
    <section className="py-20 bg-white" id="contact">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl font-bold mb-6 text-brand-gray">
            พร้อมเริ่มต้นแล้วใช่ไหม?
          </h2>
          <p className="text-xl text-gray-600">
            ติดต่อเราวันนี้ เพื่อปรึกษาและเริ่มใช้บริการ Supply Chain Finance
          </p>
        </div>

        <div className="bg-gradient-subtle p-8 rounded-xl shadow-lg animate-fade-in">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>ชื่อ-นามสกุล *</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="กรอกชื่อ-นามสกุล" 
                          {...field} 
                          data-testid="contact-name"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>อีเมล *</FormLabel>
                      <FormControl>
                        <Input 
                          type="email"
                          placeholder="your@email.com" 
                          {...field} 
                          data-testid="contact-email"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>เบอร์โทรศัพท์ *</FormLabel>
                      <FormControl>
                        <Input 
                          type="tel"
                          placeholder="0X-XXXX-XXXX" 
                          {...field} 
                          data-testid="contact-phone"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="company"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>ชื่อบริษัท *</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="ชื่อบริษัท/ห้างร้าน" 
                          {...field} 
                          data-testid="contact-company"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="businessType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ประเภทธุรกิจ</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="contact-business-type">
                          <SelectValue placeholder="เลือกประเภทธุรกิจ" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="manufacturing">การผลิต</SelectItem>
                        <SelectItem value="trading">การค้า</SelectItem>
                        <SelectItem value="services">บริการ</SelectItem>
                        <SelectItem value="retail">ค้าปลีก</SelectItem>
                        <SelectItem value="wholesale">ค้าส่ง</SelectItem>
                        <SelectItem value="construction">ก่อสร้าง</SelectItem>
                        <SelectItem value="technology">เทคโนโลยี</SelectItem>
                        <SelectItem value="other">อื่น ๆ</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="monthlyRevenue"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>รายได้ต่อเดือน (โดยประมาณ)</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="contact-monthly-revenue">
                          <SelectValue placeholder="เลือกช่วงรายได้" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="under-1m">ต่ำกว่า 1 ล้านบาท</SelectItem>
                        <SelectItem value="1m-5m">1-5 ล้านบาท</SelectItem>
                        <SelectItem value="5m-10m">5-10 ล้านบาท</SelectItem>
                        <SelectItem value="10m-50m">10-50 ล้านบาท</SelectItem>
                        <SelectItem value="over-50m">มากกว่า 50 ล้านบาท</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ข้อความเพิ่มเติม</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="บอกเราเกี่ยวกับความต้องการของคุณ..." 
                        className="resize-none"
                        rows={4}
                        {...field} 
                        data-testid="contact-message"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="privacy"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        data-testid="contact-privacy"
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel className="text-sm">
                        ฉันยอมรับ{" "}
                        <a href="#" className="text-brand-blue hover:underline">
                          เงื่อนไขการใช้งาน
                        </a>{" "}
                        และ{" "}
                        <a href="#" className="text-brand-blue hover:underline">
                          นโยบายความเป็นส่วนตัว
                        </a>
                      </FormLabel>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="text-center">
                <Button 
                  type="submit" 
                  disabled={contactMutation.isPending}
                  className="bg-gradient-brand text-white px-10 py-4 rounded-lg font-semibold text-lg hover:shadow-lg transition-all duration-300 disabled:opacity-50"
                  data-testid="contact-submit"
                >
                  <Send className="mr-2 h-5 w-5" />
                  {contactMutation.isPending ? "กำลังส่ง..." : "ส่งข้อมูลและนัดคุยกับผู้เชี่ยวชาญ"}
                </Button>
                <p className="text-gray-600 text-sm mt-4">
                  เราจะติดต่อกลับภายใน 24 ชั่วโมง
                </p>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </section>
  );
}
