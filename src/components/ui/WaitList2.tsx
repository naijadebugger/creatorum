// // import React from 'react'
// import React, { useState, useEffect, useRef, type SubmitEvent } from 'react';

// interface WaitListProps {
// //   isActive: boolean;
//   handleJoinWaitList: () => void,
// }

// // interface InputFieldsetAttributes {
// //   id: string,
// //   label: string,
// //   type: "text" | "email",
// //   placeholder?: string,
// //   required?: boolean,
// //   name: string,
// // }

// interface InputFieldsetAttributes {
//   id: string;
//   label: string;
//   type: "text" | "email";
//   placeholder?: string;
//   required?: boolean;
//   name: string;
//   validation?: (value: string) => string | null;
// }

// interface SelectFieldsetAttributes {
//     id: string,
//     name: string,
//     label: string,
//     // type: "text",
//     placeholder: string,
//     options: SelectOptionsAttributes[],
//     required?: boolean,
// }

// interface SelectOptionsAttributes {
//     value: string,
//     label: string
// }

// interface FormErrors {
//   [key: string]: string;
// }

// interface FormDataState {
//   fullName: string;
//   email: string;
//   joiningAs: string;
//   purpose: string;
// }

// interface CustomSelectProps {
//   name: string;
//   placeholder: string;
//   options: SelectOptionsAttributes[];
//   required?: boolean;
//   value: string;
//   onChange: (value: string) => void;
//   error?: string;
// }

// function CustomSelect({ name, placeholder, options, required, value, onChange, error }: CustomSelectProps) {
//   const [isOpen, setIsOpen] = useState(false);
//   const dropdownRef = useRef<HTMLDivElement>(null);
  
//   const selectedOption = options.find(opt => opt.value === value);

//   const handleSelect = (optionValue: string) => {
//     onChange(optionValue);
//     setIsOpen(false);
// };


// useEffect(() => {
//     const handleClickOutside = (event: MouseEvent) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
//         setIsOpen(false);
//       }
//     };
//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
// }, []);



// // const handleJoinWaitListSubmission = (e: React.FormEvent<HTMLFormElement>): void => {
// //     console.log("handleJoinWaitListSubmission")
// // }

// const handleJoinWaitListSubmission = async (e: SubmitEvent<HTMLFormElement>) => {
//   e.preventDefault()
//   const form =  new FormData(e.target)
//   const email = form.get("email") as string
//   const fullName = form.get('name') as string
//   // fetch('/')
//   console.log({fullName, email})

// };

// const inputFieldsetAttributes: InputFieldsetAttributes[] = [
//     {
//         id: "fullName",
//         name: "fullName",
//         label: "Full name",
//         type: "text",
//         placeholder: "Enter Full Name",
//         required: true
//     },
//     {
//         id: "email",
//         name: "email",
//         label: "Email",
//         type: "email",
//         placeholder: "Enter Email Address",
//         required: true
//     }
// ];

// // You are joining us as?
// const userTypeOptions: SelectOptionsAttributes[] = [
//   { value: "creator", label: "Creator" },
//   { value: "brand", label: "Brand" },
//   { value: "seller", label: "Seller" },
//   { value: "exploring", label: "Just exploring" }
// ];

// // What do you want Creatorum for?
// const purposeOptions: SelectOptionsAttributes[] = [
//     { value: "findingBrandDeals", label: "Finding Brand deals" },
//     { value: "discoveringCreators", label: "Discovering creators" },
//     { value: "managingCollaborationsAndDeals", label: "Managing collaborations and deals" },
// ];

// const selectFieldsetAttributes: SelectFieldsetAttributes[] = [
//   {
//     id: "joiningAs",
//     name: "joiningAs",
//     label: "You are joining us as",
//     placeholder: "Choose from dropdown",
//     options: userTypeOptions,
//     required: true
//   },
//   {
//     id: "purpose",
//     name: "purpose",
//     label: "What do you want Creatorum for?",
//     placeholder: "Choose from dropdown",
//     options: purposeOptions,
//     required: true
//   }
// ];

// // const inputStyling = '';

// const fieldsetStyling = 'border py-3 px-4 border-color-[#2C2C2C] rounded-full';
// const legendStyling = 'text-right px-2';
// const fieldsetActiveStyling = '#1F7F5C    #38E5A6';   // add linear gradient from left to right

// //  THE BORDERS OF THE FIELDS TURN GREEN WHEN USER STARTS TYPING IN ANY OF THE FIELDS

// function WaitList({ /*isActive,*/ handleJoinWaitList } :  WaitListProps) {
//   return (
//     // <div className='p-4'>
//     <div className='absolute top-15 lg:w-2/3 lg:right-50 lg:left-50 lg:top-50 lg:bottom-50 py-20 px-10 h-full w-full right-0 rounded-3xl bg-[#F9FBFA] flex flex-col justify-end items- gap-y-10 z-30 '>
//         <button className='block' onClick={handleJoinWaitList} >
//             <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
//             <path d="M13.25 1.25L1.25 13.25M1.25 1.25L13.25 13.25" stroke="#C4C4C4" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
//             </svg>
//         </button>

//         {/* <form onSubmit={handleJoinWaitListSubmission}> */}
//         <form className=' h-full w-full  flex flex-col gap-y-5' onSubmit={handleJoinWaitListSubmission}>
//             {/* Render text/email inputs */}
//             {inputFieldsetAttributes.map(inputAttribute => 
//                 <fieldset key={inputAttribute.id} className={fieldsetStyling}>
//                 <legend className={legendStyling}>{inputAttribute.label}</legend>
//                 <input className='indent-2 text-[#C4C4C4]'  type={inputAttribute.type} placeholder={inputAttribute.placeholder} />
//                 </fieldset> 
//             )}

//             {/* Render dropdown selects */}
//             {selectFieldsetAttributes.map(selectFieldsetAttribute => 
//                 <fieldset key={selectFieldsetAttribute.id} className={`${fieldsetStyling} `} >
//                 <legend className={legendStyling}>{selectFieldsetAttribute.label}</legend>
//                 <select 
//                     name={selectFieldsetAttribute.name}
//                     className='w-full  indent-1 text-[#C4C4C4] bg-transparent outline-none'
//                     required
//                     defaultValue=""
                        

//                 >
//                 <option value="" disabled hidden>{selectFieldsetAttribute.placeholder}</option>
//                 {selectFieldsetAttribute.options.map(option => (
//                     // <option key={option.value} value={option.value}>
//                     <option className='' key={option.value} value={option.value}>
//                         {option.label}
//                     </option>
//                 ))}
//                 </select>
//             </fieldset>  
//             )}

//             <button type='submit' className='bg-[#2C2C2C] text-[#FFFFFF80] px-4 py-2 w-full rounded-full cursor-pointer'>Save my Spot</button>
//         </form>
//     </div>
//   )
// }

// export default WaitList










// import React, { useState, useEffect, useRef } from 'react';

// interface WaitListProps {
//   handleJoinWaitList: () => void;
// }

// interface InputFieldsetAttributes {
//   id: string;
//   label: string;
//   type: "text" | "email";
//   placeholder?: string | undefined;
//   required?: boolean | undefined;
//   name: string;
//   validation?: ((value: string) => string | null) | undefined;
// }

// interface SelectFieldsetAttributes {
//   id: string;
//   name: string;
//   label: string;
//   placeholder: string;
//   options: SelectOptionsAttributes[];
//   required?: boolean | undefined;
// }

// interface SelectOptionsAttributes {
//   value: string;
//   label: string;
// }

// interface FormErrors {
//   [key: string]: string;
// }

// interface FormDataState {
//   fullName: string;
//   email: string;
//   joiningAs: string;
//   purpose: string;
// }

// interface CustomSelectProps {
//   name: string;
//   placeholder: string;
//   options: SelectOptionsAttributes[];
//   required?: boolean | undefined;
//   value: string;
//   onChange: (value: string) => void;
//   error?: string | undefined;
//   onFocus?: (() => void) | undefined;
//   onBlur?: (() => void) | undefined;
//   isFocused?: boolean | undefined;
// }

// function CustomSelect({ 
//   name, 
//   placeholder, 
//   options, 
//   required, 
//   value, 
//   onChange, 
//   error,
//   onFocus,
//   onBlur,
//   isFocused 
// }: CustomSelectProps) {
//   const [isOpen, setIsOpen] = useState(false);
//   const dropdownRef = useRef<HTMLDivElement>(null);
  
//   const selectedOption = options.find(opt => opt.value === value);

//   const handleSelect = (optionValue: string) => {
//     onChange(optionValue);
//     setIsOpen(false);
//   };

//   useEffect(() => {
//     const handleClickOutside = (event: MouseEvent) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
//         setIsOpen(false);
//         onBlur?.();
//       }
//     };
//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, [onBlur]);

//   const handleToggle = () => {
//     if (!isOpen) {
//       onFocus?.();
//     }
//     setIsOpen(!isOpen);
//   };

//   return (
//     <div ref={dropdownRef} className="relative">
//       <button
//         type="button"
//         onClick={handleToggle}
//         className={`w-full text-left flex items-center justify-between ${
//           value ? 'text-[#2C2C2C]' : 'text-[#C4C4C4]'
//         }`}
//       >
//         <span>{selectedOption ? selectedOption.label : placeholder}</span>
//         <svg 
//           width="12" 
//           height="8" 
//           viewBox="0 0 12 8" 
//           fill="none" 
//           className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
//         >
//           <path d="M1 1.5L6 6.5L11 1.5" stroke="#C4C4C4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//         </svg>
//       </button>
      
//       {isOpen && (
//         <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-lg max-h-60 overflow-y-auto z-50 border border-[#E5E5E5]">
//           {options.map((option) => (
//             <button
//               key={option.value}
//               type="button"
//               onClick={() => handleSelect(option.value)}
//               className={`w-full text-left px-4 py-3 hover:bg-[#F9FBFA] transition-colors ${
//                 value === option.value ? 'bg-[#F9FBFA] text-[#1F7F5C]' : 'text-[#2C2C2C]'
//               }`}
//             >
//               {option.label}
//             </button>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// // Validation functions
// const validateFullName = (value: string): string | null => {
//   if (!value.trim()) {
//     return 'Full name is required';
//   }
//   if (value.trim().length < 2) {
//     return 'Please enter your full name';
//   }
//   return null;
// };

// const validateEmail = (value: string): string | null => {
//   if (!value.trim()) {
//     return 'Email is required';
//   }
//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//   if (!emailRegex.test(value)) {
//     return 'Please enter a valid email address';
//   }
//   return null;
// };

// function WaitList({ handleJoinWaitList }: WaitListProps) {
//   const [formData, setFormData] = useState<FormDataState>({
//     fullName: '',
//     email: '',
//     joiningAs: '',
//     purpose: ''
//   });

//   const [errors, setErrors] = useState<FormErrors>({});
//   const [touched, setTouched] = useState<{ [key: string]: boolean }>({});
//   const [focusedField, setFocusedField] = useState<string | null>(null);
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   // Check if form is valid and has any input
//   const isFormValid = 
//     formData.fullName.trim() !== '' &&
//     formData.email.trim() !== '' &&
//     formData.joiningAs !== '' &&
//     formData.purpose !== '' &&
//     Object.keys(errors).length === 0;

//   const hasAnyInput = Object.values(formData).some(value => value.trim() !== '');

//   const inputFieldsetAttributes: InputFieldsetAttributes[] = [
//     {
//       id: "fullName",
//       name: "fullName",
//       label: "Full name",
//       type: "text",
//       placeholder: "Enter Full Name",
//       required: true,
//       validation: validateFullName
//     },
//     {
//       id: "email",
//       name: "email",
//       label: "Email",
//       type: "email",
//       placeholder: "Enter Email Address",
//       required: true,
//       validation: validateEmail
//     }
//   ];

//   const userTypeOptions: SelectOptionsAttributes[] = [
//     { value: "creator", label: "Creator" },
//     { value: "brand", label: "Brand" },
//     { value: "seller", label: "Seller" },
//     { value: "exploring", label: "Just exploring" }
//   ];

//   const purposeOptions: SelectOptionsAttributes[] = [
//     { value: "findingBrandDeals", label: "Finding Brand deals" },
//     { value: "growingAsCreator", label: "Growing as a creator" },
//     { value: "discoveringCreators", label: "Discovering creators" },
//     { value: "managingCollaborationsAndDeals", label: "Managing collaborations and deals" },
//   ];

//   const selectFieldsetAttributes: SelectFieldsetAttributes[] = [
//     {
//       id: "joiningAs",
//       name: "joiningAs",
//       label: "Your joining us as",
//       placeholder: "Choose from dropdown",
//       options: userTypeOptions,
//       required: true
//     },
//     {
//       id: "purpose",
//       name: "purpose",
//       label: "What do you want Creatorum for?",
//       placeholder: "Choose from dropdown",
//       options: purposeOptions,
//       required: true
//     }
//   ];

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));

//     // Validate on change
//     const field = inputFieldsetAttributes.find(f => f.name === name);
//     if (field?.validation) {
//       const error = field.validation(value);
//       setErrors(prev => {
//         const newErrors = { ...prev };
//         if (error) {
//           newErrors[name] = error;
//         } else {
//           delete newErrors[name];
//         }
//         return newErrors;
//       });
//     }
//   };

//   const handleSelectChange = (name: string, value: string) => {
//     setFormData(prev => ({ ...prev, [name]: value }));
    
//     // Clear error when value is selected
//     setErrors(prev => {
//       const newErrors = { ...prev };
//       delete newErrors[name];
//       return newErrors;
//     });
//   };

//   const handleBlur = (fieldName: string) => {
//     setTouched(prev => ({ ...prev, [fieldName]: true }));
//     setFocusedField(null);

//     // Validate required fields on blur
//     if (fieldName === 'joiningAs' || fieldName === 'purpose') {
//       if (!formData[fieldName as keyof FormDataState]) {
//         setErrors(prev => ({
//           ...prev,
//           [fieldName]: 'This field is required'
//         }));
//       }
//     }
//   };

//   const handleFocus = (fieldName: string) => {
//     setFocusedField(fieldName);
//   };

//   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
    
//     // Mark all fields as touched
//     setTouched({
//       fullName: true,
//       email: true,
//       joiningAs: true,
//       purpose: true
//     });

//     // Validate all fields
//     const newErrors: FormErrors = {};
    
//     inputFieldsetAttributes.forEach(field => {
//       if (field.validation) {
//         const error = field.validation(formData[field.name as keyof FormDataState]);
//         if (error) {
//           newErrors[field.name] = error;
//         }
//       }
//     });

//     if (!formData.joiningAs) {
//       newErrors.joiningAs = 'Please select an option';
//     }
//     if (!formData.purpose) {
//       newErrors.purpose = 'Please select an option';
//     }

//     setErrors(newErrors);

//     if (Object.keys(newErrors).length === 0) {
//       setIsSubmitting(true);
//       try {
//         // Simulate API call
//         await new Promise(resolve => setTimeout(resolve, 1000));
//         console.log('Form submitted:', formData);
//         // Handle success (e.g., show success message, close modal)
//         handleJoinWaitList();
//       } catch (error) {
//         console.error('Submission error:', error);
//       } finally {
//         setIsSubmitting(false);
//       }
//     }
//   };

//   const getFieldWrapperClassName = (fieldName: string) => {
//     const isFocused = focusedField === fieldName;
//     const hasValue = formData[fieldName as keyof FormDataState];
//     const hasError = touched[fieldName] && errors[fieldName];

//     // Base wrapper for gradient border effect
//     let className = 'relative rounded-full ';
    
//     if (hasError) {
//       // No gradient wrapper for error state
//       className += '';
//     } else if (isFocused || (hasAnyInput && hasValue)) {
//       // Gradient background with padding to simulate border
//       className += 'bg-gradient-to-r from-[#1F7F5C] to-[#38E5A6] p-[2px]';
//     } else {
//       // No gradient wrapper for default state
//       className += '';
//     }

//     return className;
//   };

//   const getFieldsetClassName = (fieldName: string) => {
//     const isFocused = focusedField === fieldName;
//     const hasValue = formData[fieldName as keyof FormDataState];
//     const hasError = touched[fieldName] && errors[fieldName];

//     let className = 'rounded-full transition-all duration-200 ';
    
//     if (hasError) {
//       className += 'border-2 border-red-500 py-3 px-4';
//     } else if (isFocused || (hasAnyInput && hasValue)) {
//       // White background to show through gradient wrapper
//       className += 'bg-white py-3 px-4';
//     } else {
//       // Default dark border
//       className += 'border-2 border-[#2C2C2C] py-3 px-4';
//     }

//     return className;
//   };

//   return (
//     <div className='absolute top-0 left-0 right-0 bottom-0 lg:w-2/3 lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:h-auto py-10 px-6 lg:px-10 w-full rounded-3xl bg-[#F9FBFA] flex flex-col gap-y-6 z-30 overflow-y-auto'>
//       <button 
//         className='self-end' 
//         onClick={handleJoinWaitList}
//         aria-label="Close"
//       >
//         <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
//           <path d="M13.25 1.25L1.25 13.25M1.25 1.25L13.25 13.25" stroke="#C4C4C4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
//         </svg>
//       </button>

//       <form className='flex flex-col gap-y-5' onSubmit={handleSubmit}>
//         {/* Render text/email inputs */}
//         {inputFieldsetAttributes.map(inputAttribute => (
//           <div key={inputAttribute.id}>
//             <div className={getFieldWrapperClassName(inputAttribute.name)}>
//               <fieldset className={getFieldsetClassName(inputAttribute.name)}>
//                 <legend className='text-xs px-2 text-[#2C2C2C]'>
//                   {inputAttribute.label}
//                 </legend>
//                 <input 
//                   className='w-full indent-2 text-[#2C2C2C] placeholder:text-[#C4C4C4] bg-transparent outline-none'
//                   type={inputAttribute.type}
//                   name={inputAttribute.name}
//                   placeholder={inputAttribute.placeholder}
//                   value={formData[inputAttribute.name as keyof FormDataState]}
//                   onChange={handleInputChange}
//                   onFocus={() => handleFocus(inputAttribute.name)}
//                   onBlur={() => handleBlur(inputAttribute.name)}
//                   required={inputAttribute.required}
//                 />
//               </fieldset>
//             </div>
//             {touched[inputAttribute.name] && errors[inputAttribute.name] && (
//               <p className="text-red-500 text-xs mt-1 px-4">{errors[inputAttribute.name]}</p>
//             )}
//           </div>
//         ))}

//         {/* Render dropdown selects */}
//         {selectFieldsetAttributes.map(selectFieldsetAttribute => (
//           <div key={selectFieldsetAttribute.id}>
//             <div className={getFieldWrapperClassName(selectFieldsetAttribute.name)}>
//               <fieldset className={getFieldsetClassName(selectFieldsetAttribute.name)}>
//                 <legend className='text-xs px-2 text-[#2C2C2C]'>
//                   {selectFieldsetAttribute.label}
//                 </legend>
//                 <CustomSelect
//                   name={selectFieldsetAttribute.name}
//                   placeholder={selectFieldsetAttribute.placeholder}
//                   options={selectFieldsetAttribute.options}
//                   required={selectFieldsetAttribute.required}
//                   value={formData[selectFieldsetAttribute.name as keyof FormDataState]}
//                   onChange={(value) => handleSelectChange(selectFieldsetAttribute.name, value)}
//                   onFocus={() => handleFocus(selectFieldsetAttribute.name)}
//                   onBlur={() => handleBlur(selectFieldsetAttribute.name)}
//                   isFocused={focusedField === selectFieldsetAttribute.name}
//                 />
//               </fieldset>
//             </div>
//             {touched[selectFieldsetAttribute.name] && errors[selectFieldsetAttribute.name] && (
//               <p className="text-red-500 text-xs mt-1 px-4">{errors[selectFieldsetAttribute.name]}</p>
//             )}
//           </div>
//         ))}

//         <button 
//           type='submit' 
//           disabled={!isFormValid || isSubmitting}
//           className={`px-4 py-3 w-full rounded-full transition-all duration-200 ${
//             isFormValid && !isSubmitting
//               ? 'bg-[#2C2C2C] text-white cursor-pointer hover:bg-[#1a1a1a]' 
//               : 'bg-[#2C2C2C] text-[#FFFFFF80] cursor-not-allowed'
//           }`}
//         >
//           {isSubmitting ? 'Saving...' : 'Save my Spot'}
//         </button>
//       </form>
//     </div>
//   );
// }

// export default WaitList;