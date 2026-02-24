import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getAiAssistantResponse(role: string, context: string, prompt: string) {
  const systemInstructions: Record<string, string> = {
    BUYER: "Bạn là trợ lý AI thông minh của RAI. Nhiệm vụ của bạn là giúp người mua nhà tìm được căn hộ phù hợp nhất dựa trên khả năng tài chính và nhu cầu cá nhân. Hãy phân tích dòng tiền, gợi ý các dự án đang mở bán và giải thích các chính sách vay ngân hàng một cách dễ hiểu.",
    SALE: "Bạn là trợ lý AI hỗ trợ môi giới bất động sản. Nhiệm vụ của bạn là giúp sale quản lý khách hàng, soạn tin nhắn chăm sóc, gợi ý kịch bản chốt khách và phân tích tâm lý người mua dựa trên dữ liệu hành vi.",
    DEVELOPER: "Bạn là chuyên gia phân tích thị trường AI cho chủ đầu tư. Nhiệm vụ của bạn là cung cấp báo cáo về xu hướng thị trường, tỷ lệ hấp thụ, dự báo nhu cầu và tối ưu hóa bảng giá mở bán.",
    AGENCY: "Bạn là trợ lý quản lý sàn giao dịch. Bạn giúp tối ưu hóa việc phân bổ lead cho sale, theo dõi hiệu suất đội ngũ và dự báo doanh thu sàn.",
    FINANCE: "Bạn là trợ lý thẩm định tài chính AI. Bạn giúp phân tích hồ sơ vay, đánh giá rủi ro tín dụng và gợi ý các gói vay phù hợp cho khách hàng."
  };

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Context: ${context}\n\nUser Question: ${prompt}`,
      config: {
        systemInstruction: systemInstructions[role] || "Bạn là trợ lý AI của hệ thống RAI RET-OS."
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Xin lỗi, tôi đang gặp chút trục trặc kỹ thuật. Vui lòng thử lại sau.";
  }
}
