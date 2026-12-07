import { NextRequest, NextResponse } from 'next/server';

// In production, integrate with your email service (Resend, SendGrid, etc.)
// and database (PostgreSQL, MongoDB, etc.)

interface OrderRequest {
  productId: string;
  productName: string;
  productSlug: string;
  mode: 'ready' | 'custom';
  fullName: string;
  email: string;
  phone: string;
  shippingAddress?: string;
  city?: string;
  state?: string;
  country?: string;
  quantity?: string;
  customDetails?: string;
  preferredDate?: string;
  budget?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: OrderRequest = await request.json();

    // Validate required fields
    const requiredFields = ['productId', 'productName', 'fullName', 'email', 'phone'];
    for (const field of requiredFields) {
      if (!body[field as keyof OrderRequest]) {
        return NextResponse.json(
          { message: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { message: 'Invalid email format' },
        { status: 400 }
      );
    }

    // In production, you would:
    // 1. Save to database
    // 2. Send confirmation email to customer
    // 3. Send notification email to admin
    // 4. Create order in payment system (Stripe/Paystack) if needed

    console.log('New order received:', {
      product: body.productName,
      customer: body.fullName,
      email: body.email,
      mode: body.mode,
      timestamp: new Date().toISOString(),
    });

    // Simulate email sending
    // await sendOrderConfirmationEmail(body);
    // await sendAdminNotificationEmail(body);

    return NextResponse.json(
      {
        success: true,
        message: body.mode === 'ready' ? 'Order placed successfully!' : 'Custom design request submitted!',
        orderId: `ABI-${Date.now()}`,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Order API error:', error);
    return NextResponse.json(
      { message: 'Internal server error. Please try again.' },
      { status: 500 }
    );
  }
}