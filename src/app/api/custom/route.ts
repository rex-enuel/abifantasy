import { NextRequest, NextResponse } from 'next/server';

interface CustomRequest {
  occasion: string;
  style: string;
  colors: string;
  materials: string;
  inspiration: string;
  budget: string;
  timeline: string;
  headSize: string;
  hairType: string;
  name: string;
  email: string;
  phone: string;
  whatsapp: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: CustomRequest = await request.json();

    // Validate required fields
    const requiredFields = ['occasion', 'style', 'colors', 'budget', 'timeline', 'name', 'email', 'phone'];
    for (const field of requiredFields) {
      if (!body[field as keyof CustomRequest]) {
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
    // 3. Send notification email to design team
    // 4. Create lead in CRM

    console.log('New custom request received:', {
      customer: body.name,
      email: body.email,
      occasion: body.occasion,
      budget: body.budget,
      timeline: body.timeline,
      timestamp: new Date().toISOString(),
    });

    // Simulate email sending
    // await sendCustomConfirmationEmail(body);
    // await sendDesignTeamNotificationEmail(body);

    return NextResponse.json(
      {
        success: true,
        message: 'Custom design request submitted! Our team will contact you within 24 hours.',
        requestId: `ABI-CUSTOM-${Date.now()}`,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Custom API error:', error);
    return NextResponse.json(
      { message: 'Internal server error. Please try again.' },
      { status: 500 }
    );
  }
}