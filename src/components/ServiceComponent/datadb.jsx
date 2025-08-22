// "use client";

// import { motion } from "framer-motion";
// import HeadingWithDot from "../../../DotCollision/HeadingWithDot";
// import fadeIn from "../../../Varient";
// import ExploreAndArrowbtn from "../../../buttons/ExploreAndArrowbtn";

// const AiWorkSection = ({ WorkSectionData, col }) => {
//   const { label, label2, workCardsData, btnText } = WorkSectionData;

//   return (
//     <motion.section
//       variants={fadeIn("down", 0.2)}
//       initial="hidden"
//       whileInView="show"
//       viewport={{ once: true, amount: 0.1 }}
//       className="relative p-6 bg-white/5 w-[95%] mx-auto rounded-xl overflow-hidde my-10"
//     >
//       <div className="mb-6">
//         <HeadingWithDot
//           title={label}
//           sdot="bg-blue-300"
//           txtcolor="text-white"
//         />
//       </div>

//       <div
//         className={`flex ${col ?? "flex-row"} justify-between flex-wrap mb-8`}
//       >
//         <h3 className="text-2xl md:text-4xl font-bold mb-6">{label2}</h3>
//         {btnText && (
//           <ExploreAndArrowbtn
//             val={1}
//             bg="bg-blue-400"
//             hoverbg="bg-blue-400"
//             textcolor="text-white"
//             hovertxtcolor="text-white"
//             content={btnText}
//           />
//         )}
//       </div>
//       <div className="flex space-y-5 gap-4 flex-wrap ">
//         {workCardsData.map((card, i) => (
//           <div key={i} className="space-y-6">
//             {/* Step Header */}
//             <div className="flex flex-col items-start space-x-4 space-y-4">
//               <span className="w-10 h-10 flex items-center justify-center rounded-full bg-sky-500 text-white font-semibold">
//                 {card.number}
//               </span>
//               <div className="space-y-3">
//                 <h3 className="text-3xl font-semibold">{card.title}</h3>
//                 <p className="text-gray-300">{card.description}</p>
                
//               </div>
//             </div>

//             {/* Steps Flow */}
//             <div
//               className="flex-1 relative flex flex-col items-center space-y-10
//     after:content-[''] after:absolute after:top-0 after:bottom-0
//     after:left-1/2 after:-translate-x-1/2 after:w-px
//     after:border-l after:border-dashed after:border-sky-400/50"
//             >
//               {card.steps &&
//                 card.steps.map((step, idx) => {
//                   if (step.type === "box") {
//                     const Icon = step.icon;
//                     return (
//                       <div
//                         key={idx}
//                         className={` bg-sky-500 px-5 py-4 rounded-lg shadow-lg w-80 flex items-center space-x-3 relative z-10 text-white`}
//                         style={{
//                           boxShadow:
//                             "rgba(0, 0, 0, 0.25) -0.856598px 0.621454px 0px -0.625px, rgba(0, 0, 0, 0.24) -2.03029px 1.47295px 0px -1.25px, rgba(0, 0, 0, 0.23) -3.70346px 2.68682px 0px -1.875px, rgba(0, 0, 0, 0.22) -6.15699px 4.46684px 0px -2.5px, rgba(0, 0, 0, 0.2) -9.94304px 7.21358px 0px -3.125px, rgba(0, 0, 0, 0.17) -16.2758px 11.8079px 0px -3.75px, rgba(0, 0, 0, 0.114) -28.0258px 20.3324px 0px -4.375px, rgba(0, 0, 0, 0) -51px 37px 0px -5px",
//                         }}
//                       >
//                         <div className="flex items-center justify-center space-x-2 mb-1">
//                           <Icon size={32} />
//                         </div>
//                         <div>
//                           <h2 className="font-bold text-lg md:text-2xl">
//                             {step.title}
//                           </h2>
//                           <p className="text-sm">{step.message}</p>
//                         </div>
//                       </div>
//                     );
//                   }

//                   if (step.type === "wait") {
//                     const Icon = step.icon;
//                     return (
//                       <div
//                         key={idx}
//                         className="flex items-center space-x-2 text-gray-300 bg-black z-10"
//                       >
//                         {Icon && (
//                           <div className="w-12 h-12 flex items-center justify-center   bg-black">
//                             <Icon
//                               size={32}
//                               className="text-white pr-3 border-r border-gray-100/40"
//                             />
//                           </div>
//                         )}

//                         <span className="text-md text-white">
//                           {step.message}
//                         </span>
//                       </div>
//                     );
//                   }
//                 })}
//             </div>
//           </div>
//         ))}
//       </div>
//     </motion.section>
//   );
// };

// export default AiWorkSection;
