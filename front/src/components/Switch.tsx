// switch (field.type) {
//   case 'text':
//     return <input type="text" ... />;
  
//   case 'email':
//     return <input type="email" ... />;
  
//   case 'tel':
//     return <input type="tel" ... />;
  
//   case 'date':
//     return <input type="date" ... />;
  
//   case 'number':
//     return <input type="number" ... />;
  
//   case 'textarea':
//     return <textarea ... />;
  
//   case 'select':
//     return (
//       <select ...>
//         {field.options.map(option => (
//           <option key={option.value} value={option.value}>
//             {option.label}
//           </option>
//         ))}
//       </select>
//     );
  
//   case 'checkbox':
//     return <input type="checkbox" ... />;
  
//   case 'radio':
//     return (
//       <div>
//         {field.options.map(option => (
//           <label key={option.value}>
//             <input type="radio" name={field.name} value={option.value} />
//             {option.label}
//           </label>
//         ))}
//       </div>
//     );
  
//   case 'image':
//     return <input type="file" accept="image/*" ... />;
  
//   case 'file':
//     return <input type="file" ... />;
  
//   case 'list':
//     return (
//       <table>
//         <thead>...</thead>
//         <tbody>...</tbody>
//       </table>
//     );
  
//   case 'map':
//     return <GoogleMap ... />;
  
//   case 'signature':
//     return <SignaturePad ... />;
  
//   case 'datetime':
//     return <input type="datetime-local" ... />;
  
//   default:
//     return null;
// }
