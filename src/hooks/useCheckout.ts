import { useMutation } from "@tanstack/react-query";

export function useCheckout() {
  return useMutation({
    // mutationFn: (orderData) => {
    mutationFn: (orderData: any) => {
      return new Promise((resolve) => {
        setTimeout(() => {
          console.log("Testing Data Received:", orderData);
          resolve({ id: "success", status: "success" });
        }, 2500);
      });
    },
    onSuccess: (data) => {
      console.log("Order confirmed!", data);
    }
  });
}
