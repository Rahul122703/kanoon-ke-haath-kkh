// /components/EmailTemplate.tsx
import React from "react";

interface EmailTemplateProps {
  email: string;
}

const EmailTemplate: React.FC<EmailTemplateProps> = ({ email }) => {
  return (
    <div
      style={{
        fontFamily: "'Montserrat', sans-serif",
        padding: "20px",
        color: "#333",
      }}>
      <h1 style={{ color: "#4470F5" }}>New Legal Update Subscription</h1>
      <p>
        You have a new subscriber for legal updates with the following email:
      </p>
      <p
        style={{
          fontWeight: "bold",
          fontSize: "18px",
          marginTop: "10px",
          color: "#000",
        }}>
        {email}
      </p>
      <p style={{ marginTop: "20px", fontSize: "14px", color: "#666" }}>
        Please add this user to your subscription list.
      </p>
    </div>
  );
};

export default EmailTemplate;
