import * as React from 'react';

export const ContactEmailTemplate = ({ name, email, message }: { name: String, email: String, message: String}) => (
  <div style={{
    fontFamily: 'Arial, sans-serif',
    maxWidth: '600px',
    margin: '0 auto',
    backgroundColor: '#ffffff',
    padding: '20px'
  }}>
    {/* Header */}
    <div style={{
      backgroundColor: '#4470F5',
      color: 'white',
      padding: '20px',
      borderRadius: '8px 8px 0 0',
      textAlign: 'center'
    }}>
      <h1 style={{ margin: '0', fontSize: '24px' }}>
        New Contact Form Submission
      </h1>
    </div>

    {/* Content */}
    <div style={{
      backgroundColor: '#f9f9f9',
      padding: '30px',
      borderRadius: '0 0 8px 8px',
      border: '1px solid #e0e0e0'
    }}>
      {/* Contact Details */}
      <div style={{
        backgroundColor: 'white',
        padding: '20px',
        borderRadius: '8px',
        marginBottom: '20px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ 
          color: '#333', 
          marginTop: '0',
          marginBottom: '15px',
          fontSize: '18px'
        }}>
          Contact Information
        </h2>
        
        <div style={{ marginBottom: '10px' }}>
          <strong style={{ color: '#4470F5' }}>Name:</strong>
          <span style={{ marginLeft: '10px', color: '#333' }}>{name}</span>
        </div>
        
        <div style={{ marginBottom: '10px' }}>
          <strong style={{ color: '#4470F5' }}>Email:</strong>
          <span style={{ marginLeft: '10px', color: '#333' }}>
            <a href={`mailto:${email}`} style={{ color: '#4470F5', textDecoration: 'none' }}>
              {email}
            </a>
          </span>
        </div>
      </div>

      {/* Message */}
      <div style={{
        backgroundColor: 'white',
        padding: '20px',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ 
          color: '#333', 
          marginTop: '0',
          marginBottom: '15px',
          fontSize: '18px'
        }}>
          Message
        </h2>
        
        <div style={{
          backgroundColor: '#f8f9fa',
          padding: '15px',
          borderRadius: '4px',
          border: '1px solid #e9ecef',
          color: '#333',
          lineHeight: '1.6',
          whiteSpace: 'pre-wrap'
        }}>
          {message}
        </div>
      </div>

      {/* Action Button */}
      <div style={{ textAlign: 'center', marginTop: '30px' }}>
        <a 
          href={`mailto:${email}?subject=Re: Your inquiry`}
          style={{
            backgroundColor: '#4470F5',
            color: 'white',
            padding: '12px 24px',
            textDecoration: 'none',
            borderRadius: '25px',
            fontSize: '16px',
            fontWeight: 'bold',
            display: 'inline-block'
          }}
        >
          Reply to {name}
        </a>
      </div>
    </div>

    {/* Footer */}
    <div style={{
      textAlign: 'center',
      marginTop: '20px',
      padding: '15px',
      color: '#666',
      fontSize: '12px',
      borderTop: '1px solid #e0e0e0'
    }}>
      <p style={{ margin: '0' }}>
        This email was sent from the contact form on kkh website.
      </p>
      <p style={{ margin: '5px 0 0 0' }}>
        Sent on {new Date().toLocaleString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })}
      </p>
    </div>
  </div>
);