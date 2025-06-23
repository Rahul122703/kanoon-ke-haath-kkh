const MobileNotice = () => {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
        <div className="bg-white/90 p-6 rounded-xl shadow-xl max-w-md border border-gray-300 text-center">
          <h1 className="text-2xl font-bold mb-3" style={{ color: '#1E3F99' }}>
            Mobile Experience Coming Soon
          </h1>
          <p className="text-gray-800 mb-2">
            We're currently improving the mobile experience. In the meantime, please open this website on a desktop view for best results.
          </p>
            <p className="text-sm text-gray-600 mt-6"> Reach out to us at</p>
            <p><a href="mailto:support@kanoonkehaath.com" className="text-blue-600 underline">support@kanoonkehaath.com</a></p>
            <p className="text-sm text-gray-500 mt-2">– Team Kanoon Ke Haath</p>
        </div>
      </div>
    );
  };
  
  export default MobileNotice;
  