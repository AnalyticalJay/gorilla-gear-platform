/**
 * Email Service Integration
 * Handles customer-facing email notifications using SendGrid or Mailgun
 */

// Email templates
export const emailTemplates = {
  registrationApproved: (customerName: string, loginUrl: string) => ({
    subject: 'Welcome to Gorilla Gear Nutrition - Account Approved',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #000; margin-bottom: 16px;">Welcome to Gorilla Gear Nutrition</h1>
        <p style="color: #666; line-height: 1.6; margin-bottom: 16px;">
          Hi ${customerName},
        </p>
        <p style="color: #666; line-height: 1.6; margin-bottom: 16px;">
          Your membership application has been approved! You now have access to our exclusive wholesale platform with premium pricing and dedicated support.
        </p>
        <div style="background: #F5F5F5; padding: 16px; border-radius: 4px; margin-bottom: 16px;">
          <p style="color: #666; margin: 0; font-size: 14px;">
            <strong>Next Steps:</strong>
          </p>
          <ul style="color: #666; margin: 8px 0 0 20px; font-size: 14px;">
            <li>Browse our product catalogue</li>
            <li>Build custom orders with our quote builder</li>
            <li>Submit quotes for approval and competitive pricing</li>
            <li>Complete payments via secure EFT</li>
            <li>Track shipments in real-time</li>
          </ul>
        </div>
        <p style="color: #666; line-height: 1.6; margin-bottom: 24px;">
          <a href="${loginUrl}" style="display: inline-block; background: #000; color: #FFF; padding: 12px 24px; border-radius: 4px; text-decoration: none; font-weight: 600;">
            Login to Your Account
          </a>
        </p>
        <p style="color: #999; font-size: 12px; line-height: 1.6;">
          If you have any questions, please contact our support team at support@gorillagear.com
        </p>
      </div>
    `,
    text: `Welcome to Gorilla Gear Nutrition\n\nHi ${customerName},\n\nYour membership application has been approved! You now have access to our exclusive wholesale platform.\n\nLogin: ${loginUrl}\n\nBest regards,\nGorilla Gear Nutrition Team`
  }),

  quoteApproved: (orderNumber: string, totalAmount: number, paymentDetails: string) => ({
    subject: `Quote #${orderNumber} Approved - Ready for Payment`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #000; margin-bottom: 16px;">Quote Approved</h1>
        <p style="color: #666; line-height: 1.6; margin-bottom: 16px;">
          Your quote has been reviewed and approved!
        </p>
        <div style="background: #F5F5F5; padding: 16px; border-radius: 4px; margin-bottom: 16px;">
          <p style="color: #666; margin: 0 0 12px 0;"><strong>Quote Details:</strong></p>
          <table style="width: 100%; font-size: 14px; color: #666;">
            <tr>
              <td style="padding: 4px 0;">Quote Number:</td>
              <td style="text-align: right; font-weight: 600;">#${orderNumber}</td>
            </tr>
            <tr>
              <td style="padding: 4px 0;">Total Amount:</td>
              <td style="text-align: right; font-weight: 600;">R ${totalAmount.toFixed(2)}</td>
            </tr>
          </table>
        </div>
        <p style="color: #666; line-height: 1.6; margin-bottom: 16px;">
          <strong>Next Step: Payment Required</strong>
        </p>
        <div style="background: #E8F5E9; padding: 16px; border-radius: 4px; margin-bottom: 16px; border-left: 4px solid #4CAF50;">
          <p style="color: #1B5E20; margin: 0; font-size: 14px; line-height: 1.6;">
            ${paymentDetails}
          </p>
        </div>
        <p style="color: #666; line-height: 1.6; margin-bottom: 24px;">
          Once payment is received and verified, your order will be prepared for shipment.
        </p>
        <p style="color: #999; font-size: 12px; line-height: 1.6;">
          Questions? Contact support@gorillagear.com
        </p>
      </div>
    `,
    text: `Quote #${orderNumber} Approved\n\nYour quote has been approved!\n\nTotal Amount: R ${totalAmount.toFixed(2)}\n\nPayment Required:\n${paymentDetails}\n\nBest regards,\nGorilla Gear Nutrition Team`
  }),

  paymentReceived: (orderNumber: string, amount: number, trackingUrl: string) => ({
    subject: `Payment Received - Order #${orderNumber} Confirmed`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #000; margin-bottom: 16px;">Payment Received</h1>
        <p style="color: #666; line-height: 1.6; margin-bottom: 16px;">
          Thank you! We've received your payment and your order is now being prepared.
        </p>
        <div style="background: #E8F5E9; padding: 16px; border-radius: 4px; margin-bottom: 16px; border-left: 4px solid #4CAF50;">
          <table style="width: 100%; font-size: 14px; color: #1B5E20;">
            <tr>
              <td style="padding: 4px 0;">Order Number:</td>
              <td style="text-align: right; font-weight: 600;">#${orderNumber}</td>
            </tr>
            <tr>
              <td style="padding: 4px 0;">Amount Received:</td>
              <td style="text-align: right; font-weight: 600;">R ${amount.toFixed(2)}</td>
            </tr>
            <tr>
              <td style="padding: 4px 0;">Status:</td>
              <td style="text-align: right; font-weight: 600;">Packing</td>
            </tr>
          </table>
        </div>
        <p style="color: #666; line-height: 1.6; margin-bottom: 16px;">
          <strong>What's Next?</strong>
        </p>
        <ul style="color: #666; line-height: 1.8; margin-bottom: 16px;">
          <li>Your order is being packed and prepared for shipment</li>
          <li>You'll receive a shipping notification with tracking details</li>
          <li>Monitor your order status in real-time</li>
        </ul>
        <p style="color: #666; line-height: 1.6; margin-bottom: 24px;">
          <a href="${trackingUrl}" style="display: inline-block; background: #000; color: #FFF; padding: 12px 24px; border-radius: 4px; text-decoration: none; font-weight: 600;">
            Track Your Order
          </a>
        </p>
        <p style="color: #999; font-size: 12px; line-height: 1.6;">
          Questions? Contact support@gorillagear.com
        </p>
      </div>
    `,
    text: `Payment Received - Order #${orderNumber}\n\nThank you! Your payment has been received.\n\nOrder Number: #${orderNumber}\nAmount: R ${amount.toFixed(2)}\nStatus: Packing\n\nTrack your order: ${trackingUrl}\n\nBest regards,\nGorilla Gear Nutrition Team`
  }),

  shipmentDispatched: (orderNumber: string, trackingNumber: string, trackingUrl: string, estimatedDelivery: string) => ({
    subject: `Your Order #${orderNumber} Has Shipped - Tracking Available`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #000; margin-bottom: 16px;">Your Order Has Shipped!</h1>
        <p style="color: #666; line-height: 1.6; margin-bottom: 16px;">
          Great news! Your order is on its way.
        </p>
        <div style="background: #E3F2FD; padding: 16px; border-radius: 4px; margin-bottom: 16px; border-left: 4px solid #2196F3;">
          <table style="width: 100%; font-size: 14px; color: #1565C0;">
            <tr>
              <td style="padding: 4px 0;">Order Number:</td>
              <td style="text-align: right; font-weight: 600;">#${orderNumber}</td>
            </tr>
            <tr>
              <td style="padding: 4px 0;">Tracking Number:</td>
              <td style="text-align: right; font-weight: 600; font-family: monospace;">${trackingNumber}</td>
            </tr>
            <tr>
              <td style="padding: 4px 0;">Est. Delivery:</td>
              <td style="text-align: right; font-weight: 600;">${estimatedDelivery}</td>
            </tr>
          </table>
        </div>
        <p style="color: #666; line-height: 1.6; margin-bottom: 24px;">
          <a href="${trackingUrl}" style="display: inline-block; background: #2196F3; color: #FFF; padding: 12px 24px; border-radius: 4px; text-decoration: none; font-weight: 600;">
            Track Your Shipment
          </a>
        </p>
        <p style="color: #666; line-height: 1.6; margin-bottom: 16px;">
          You can track your shipment in real-time using the tracking number above.
        </p>
        <p style="color: #999; font-size: 12px; line-height: 1.6;">
          Questions? Contact support@gorillagear.com
        </p>
      </div>
    `,
    text: `Your Order #${orderNumber} Has Shipped\n\nTracking Number: ${trackingNumber}\nEstimated Delivery: ${estimatedDelivery}\n\nTrack your shipment: ${trackingUrl}\n\nBest regards,\nGorilla Gear Nutrition Team`
  })
};

/**
 * Send customer email
 * Placeholder for SendGrid/Mailgun integration
 */
export async function sendCustomerEmail(
  to: string,
  subject: string,
  html: string,
  text: string
): Promise<boolean> {
  try {
    // TODO: Implement SendGrid or Mailgun integration
    // Example with SendGrid:
    // const sgMail = require('@sendgrid/mail');
    // sgMail.setApiKey(process.env.SENDGRID_API_KEY);
    // await sgMail.send({ to, from: 'noreply@gorillagear.com', subject, html, text });

    // For now, log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.log(`[EMAIL] To: ${to}`);
      console.log(`[EMAIL] Subject: ${subject}`);
      console.log(`[EMAIL] HTML: ${html.substring(0, 100)}...`);
    }

    return true;
  } catch (error) {
    console.error('Email send error:', error);
    return false;
  }
}

/**
 * Send registration approval email
 */
export async function sendRegistrationApprovedEmail(
  customerEmail: string,
  customerName: string,
  loginUrl: string
): Promise<boolean> {
  const template = emailTemplates.registrationApproved(customerName, loginUrl);
  return sendCustomerEmail(customerEmail, template.subject, template.html, template.text);
}

/**
 * Send quote approved email
 */
export async function sendQuoteApprovedEmail(
  customerEmail: string,
  orderNumber: string,
  totalAmount: number,
  paymentDetails: string
): Promise<boolean> {
  const template = emailTemplates.quoteApproved(orderNumber, totalAmount, paymentDetails);
  return sendCustomerEmail(customerEmail, template.subject, template.html, template.text);
}

/**
 * Send payment received email
 */
export async function sendPaymentReceivedEmail(
  customerEmail: string,
  orderNumber: string,
  amount: number,
  trackingUrl: string
): Promise<boolean> {
  const template = emailTemplates.paymentReceived(orderNumber, amount, trackingUrl);
  return sendCustomerEmail(customerEmail, template.subject, template.html, template.text);
}

/**
 * Send shipment dispatched email
 */
export async function sendShipmentDispatchedEmail(
  customerEmail: string,
  orderNumber: string,
  trackingNumber: string,
  trackingUrl: string,
  estimatedDelivery: string
): Promise<boolean> {
  const template = emailTemplates.shipmentDispatched(orderNumber, trackingNumber, trackingUrl, estimatedDelivery);
  return sendCustomerEmail(customerEmail, template.subject, template.html, template.text);
}
