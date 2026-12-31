import { redirect } from "next/navigation";

// There is no checkout: enquiries go straight to WhatsApp from the bag.
export default function CheckoutPage() {
  redirect("/cart");
}
