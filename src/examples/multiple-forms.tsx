import { useState } from "react";
import {
  DynamicForm,
  FormRegistryProvider,
  useFormActions,
  useFormValues,
  type FormDataCollectionType,
} from "react-forminate";

const address = (formId: string): FormDataCollectionType => ({
  formId,
  options: { submit: { visible: false } },
  fields: [
    {
      fieldId: `${formId}-name`,
      type: "text",
      label: "Name",
      required: true,
      requiredMessage: "Please enter a name.",
    },
    {
      fieldId: `${formId}-city`,
      type: "text",
      label: "City",
      required: true,
      requiredMessage: "Please enter a city.",
    },
  ],
});

const billing = address("billing");
const shipping = address("shipping");

// Reads one form and writes to the other
function Checkout() {
  const billingValues = useFormValues("billing");
  const shippingValues = useFormValues("shipping");
  const billingActions = useFormActions("billing");
  const shippingActions = useFormActions("shipping");
  const [order, setOrder] = useState("");

  const copy = () => {
    shippingActions.setValue("shipping-name", billingValues["billing-name"] ?? "");
    shippingActions.setValue("shipping-city", billingValues["billing-city"] ?? "");
  };
  const placeOrder = async () => {
    const results = await Promise.all([
      billingActions.validateForm(billing),
      shippingActions.validateForm(shipping),
    ]);
    setOrder(
      results.every(Boolean)
        ? JSON.stringify({ ...billingValues, ...shippingValues }, null, 2)
        : "Please complete both forms."
    );
  };

  return (
    <div className="example-toolbar">
      <button type="button" onClick={copy}>
        Ship to the billing address
      </button>
      <button type="button" onClick={placeOrder}>
        Place order
      </button>
      <pre role="status" dir="auto">{order}</pre>
    </div>
  );
}

export default function CheckoutForms() {
  return (
    <FormRegistryProvider>
      <h3>Billing</h3>
      <DynamicForm formData={billing} />
      <h3>Shipping</h3>
      <DynamicForm formData={shipping} />
      <Checkout />
    </FormRegistryProvider>
  );
}
