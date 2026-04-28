import { NextResponse } from 'next/server';

const WEBHOOK_URL = process.env.APPOINTMENT_WEBHOOK_URL;

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { name, email, problem, date } = data;

    // 1. Validate required fields
    if (!name || !email || !problem || !date) {
      return NextResponse.json({
        success: false,
        message: 'Missing required fields: name, email, problem, and date are all required.'
      }, { status: 400 });
    }

    console.log('Forwarding Appointment to Webhook:', data);

    if (!WEBHOOK_URL) {
      console.error('WEBHOOK_URL is not defined in environment variables');
      return NextResponse.json({
        success: false,
        message: 'Internal configuration error.'
      }, { status: 500 });
    }

    // 2. Send data to external webhook
    try {
      const webhookResponse = await fetch(WEBHOOK_URL as string, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!webhookResponse.ok) {
        throw new Error(`Webhook responded with status: ${webhookResponse.status}`);
      }

      // If webhook is successful
      return NextResponse.json({
        success: true,
        message: 'Appointment booked and forwarded successfully!'
      });

    } catch (webhookError: any) {
      console.error('Webhook Transmission Error:', webhookError);

      // We still return a success to the client but log the internal failure, 
      // or we can return a partial success/error depending on requirements.
      // Here we choose to return an error since the webhook is a requirement.
      return NextResponse.json({
        success: false,
        message: 'Failed to forward appointment to external service.'
      }, { status: 502 });
    }

  } catch (error) {
    console.error('API Process Error:', error);
    return NextResponse.json({
      success: false,
      message: 'Failed to process appointment request.'
    }, { status: 400 });
  }
}
