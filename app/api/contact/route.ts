import connectDB from "@/lib/mongoose";
import Message from "@/models/Message";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    // 1. دریافت اطلاعات ارسالی از فرم
    let body;

    try {
      body = await request.json();
    } catch {
      return Response.json(
        { success: false, message: "Invalid request data." },
        { status: 400 }
      );
    }

    // 2. استخراج و پاک‌سازی اطلاعات
    const name =
      typeof body.name === "string" ? body.name.trim() : "";

    const email =
      typeof body.email === "string"
        ? body.email.trim().toLowerCase()
        : "";

    const message =
      typeof body.message === "string"
        ? body.message.trim()
        : "";

    // 3. اعتبارسنجی اطلاعات
    if (!name || !email || !message) {
      return Response.json(
        {
          success: false,
          message: "Please fill in all fields.",
        },
        { status: 400 }
      );
    }

    if (
      name.length > 100 ||
      email.length > 254 ||
      message.length > 5000
    ) {
      return Response.json(
        {
          success: false,
          message: "One or more fields are too long.",
        },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return Response.json(
        {
          success: false,
          message: "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    // 4. اتصال به MongoDB
    await connectDB();

    // 5. ذخیره اطلاعات در دیتابیس
    const newMessage = await Message.create({
      name,
      email,
      message,
    });

    // 6. پاسخ موفقیت‌آمیز
    return Response.json(
      {
        success: true,
        message: "Your message has been saved successfully.",
        id: newMessage._id.toString(),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact API Error:", error);

    return Response.json(
      {
        success: false,
        message: "Something went wrong. Please try again later.",
      },
      { status: 500 }
    );
  }
}
