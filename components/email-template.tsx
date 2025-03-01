import * as React from 'react';

interface EmailTemplateProps {
  firstName: string;
  otp: string;
}

export const EmailTemplate: React.FC<Readonly<EmailTemplateProps>> = ({
  firstName,
  otp,
}) => (
  <div style={{ fontFamily: 'Arial, sans-serif', color: '#333', lineHeight: '1.6' }}>
    <h1 style={{ color: '#4CAF50' }}>Hello, {firstName}!</h1>
    <p>We are excited to have you onboard. To proceed, please use the following OTP:</p>
    <p
      style={{
        fontSize: '24px',
        fontWeight: 'bold',
        color: '#333',
        backgroundColor: '#f8f9fa',
        padding: '10px',
        borderRadius: '5px',
        display: 'inline-block',
      }}
    >
      {otp}
    </p>
    <p style={{ marginTop: '10px' }}>
      <strong>Note:</strong> This OTP is valid for 10 minutes.
    </p>
    <p>If you did not request this, please ignore this email.</p>
    <p style={{ marginTop: '20px' }}>Best regards,</p>
    <p><strong>The KKH Team</strong></p>
  </div>
);
