import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Download } from "lucide-react";

interface BuyProductDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  listing: {
    id: string;
    title: string;
    description?: string;
    category: string;
    price: number;
    user_id: string;
    quantity: number;
    location: string;
    pickup_time_start?: string;
    pickup_time_end?: string;
  };
  onSuccess?: () => void;
}

const BuyProductDialog = ({
  open,
  onOpenChange,
  listing,
  onSuccess,
}: BuyProductDialogProps) => {
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);

  const totalAmount = listing.price * quantity;

  const generatePurchaseDetails = () => {
    const details = `
PURCHASE RECEIPT
================

Purchase Date: ${new Date().toLocaleDateString()}
Time: ${new Date().toLocaleTimeString()}

PRODUCT DETAILS:
----------------
Item: ${listing.title}
Category: ${listing.category}
Description: ${listing.description || 'N/A'}
Quantity: ${quantity}
Price per unit: ₹${listing.price}
Total Amount: ₹${totalAmount}

SELLER INFORMATION:
------------------
Seller ID: ${listing.user_id}
Location: ${listing.location}
${listing.pickup_time_start ? `Pickup Time: ${listing.pickup_time_start} - ${listing.pickup_time_end}` : ''}

BUYER NOTES:
-----------
Please contact the seller to arrange pickup.
Keep this receipt for your records.

Thank you for reducing food waste!
    `;
    return details;
  };

  const downloadReceipt = () => {
    const details = generatePurchaseDetails();
    const blob = new Blob([details], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `purchase-receipt-${listing.id}-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handlePurchase = async () => {
    if (quantity < 1 || quantity > listing.quantity) {
      toast({
        title: "Invalid Quantity",
        description: `Please enter a quantity between 1 and ${listing.quantity}`,
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      
      if (userError || !user) {
        toast({
          title: "Authentication Error",
          description: "Please sign in to make a purchase",
          variant: "destructive",
        });
        setLoading(false);
        return;
      }

      // Prevent users from buying their own products
      if (user.id === listing.user_id) {
        toast({
          title: "Cannot Purchase",
          description: "You cannot buy your own listed product",
          variant: "destructive",
        });
        setLoading(false);
        return;
      }

      // Create transaction record
      const { error: transactionError } = await supabase
        .from("transactions")
        .insert({
          buyer_id: user.id,
          seller_id: listing.user_id,
          food_listing_id: listing.id,
          amount: totalAmount,
          platform_fee: 0,
          payment_method: "direct_contact",
          status: "completed"
        });

      if (transactionError) throw transactionError;

      // Update listing quantity
      const newQuantity = listing.quantity - quantity;
      const { error: updateError } = await supabase
        .from("food_listings")
        .update({
          quantity: newQuantity,
          status: newQuantity === 0 ? "completed" : "available"
        })
        .eq("id", listing.id);

      if (updateError) throw updateError;

      // Download receipt
      downloadReceipt();

      toast({
        title: "Purchase Confirmed!",
        description: "Receipt downloaded. Please contact the seller to arrange pickup.",
      });

      setLoading(false);
      onOpenChange(false);
      onSuccess?.();
    } catch (error: any) {
      console.error("Purchase error:", error);
      setLoading(false);
      
      toast({
        title: "Purchase Failed",
        description: error.message || "There was an error processing your purchase. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{listing.title}</DialogTitle>
          <DialogDescription>
            Confirm your purchase and download receipt
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="quantity">Quantity</Label>
            <Input
              id="quantity"
              type="number"
              min="1"
              max={listing.quantity}
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
              placeholder="Enter quantity"
            />
            <p className="text-sm text-muted-foreground">
              Available: {listing.quantity} units
            </p>
          </div>

          <div className="rounded-lg border p-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span>Price per unit:</span>
              <span className="font-medium">₹{listing.price}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Quantity:</span>
              <span className="font-medium">{quantity}</span>
            </div>
            <div className="border-t pt-2 flex justify-between font-semibold">
              <span>Total Amount:</span>
              <span className="text-primary">₹{totalAmount}</span>
            </div>
          </div>

          <Button 
            onClick={handlePurchase}
            disabled={loading || quantity < 1 || quantity > listing.quantity}
            className="w-full bg-gradient-primary"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Download className="mr-2 h-4 w-4" />
                Confirm & Download Receipt
              </>
            )}
          </Button>
        </div>

        <DialogFooter className="sm:justify-center">
          <p className="text-xs text-muted-foreground text-center">
            Receipt will be downloaded. Contact seller to arrange pickup.
          </p>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default BuyProductDialog;
