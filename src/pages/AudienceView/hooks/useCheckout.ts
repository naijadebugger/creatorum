// pages/AudienceView/hooks/useCheckout.ts
import { useMutation } from "@tanstack/react-query";

export function useCheckout() {
  return useMutation({
    // mutationFn: (orderData) => {
    mutationFn: (orderData: any) => {
      return new Promise((resolve) => {
        setTimeout(() => {
          console.log("Testing Data Received:", orderData);
        //   resolve({ id: "ORD-123", status: "success" });
          resolve({ id: "success", status: "success" });
        }, 2500);
      });
    },
    onSuccess: (data) => {
      // This is the "Side Effect" mentioned in the docs
      console.log("Order confirmed in hook!", data);
    }
  });
}


// // useMutation is a hook exported by tanstack query

// import { useMutation } from "@tanstack/react-query"

// function useCheckout (){
//     // mutationFn
//     const mutation = useMutation({
//         // mutationFn: (orderData) => {
//         mutationFn: (orderData: any) => {
//             // return new Promise(orderData)
//             // return new Promise((resolve, reject)){
//             return new Promise((resolve, reject) => {
//                 setTimeout(() => {
//                     console.log("Order processed for:", orderData);
//                     resolve({ status: 'success', id: 'ORD-123' });
//                 }, 2000);

//             })

            
//         },
//     })
// }

// export default useCheckout