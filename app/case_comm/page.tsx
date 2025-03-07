// import React, { useRef, useState } from 'react';
// import ReactQuill from 'react-quill';
// import 'react-quill/dist/quill.snow.css';

// export const Comment = () => {
//   const quillRef = useRef(null);
//   const [value, setValue] = useState('');

//   const submit = (e) => {
//     e.preventDefault();
//     // Get the Quill instance
//     const quill = quillRef.current.getEditor();

//     // Get the content as a Delta object
//     const delta = quill.getContents();

//     // Convert Delta to JSON string if needed
//     const jsonContent = JSON.stringify(delta);

//     console.log(jsonContent); // This will log the JSON representation of the content

//     // Alternatively, you can directly use the delta object
//     console.log(delta); // This logs the Delta object
//   };

//   return (
//     <>
//       <ReactQuill
//         ref={quillRef}
//         theme="snow"
//         value={value}
//         onChange={setValue}
//       />
//       <button onClick={submit}>Submit</button>
//     </>
//   );
// };
