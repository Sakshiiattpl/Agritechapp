import { useState } from "react";
import { router } from "expo-router";

export const USER_TYPES = [
  {
    id: "farmer",
    label: "Farmer",
    description: "I grow crops or own farmland",
    icon: "leaf" as const,
  },
  {
    id: "fpo",
    label: "FPO Member",
    description: "I am part of an FPO",
    icon: "people" as const,
  },
  {
    id: "buyer",
    label: "Buyer",
    description: "I buy agricultural produce",
    icon: "cart" as const,
  },
  {
    id: "vendor",
    label: "Vendor / Seller",
    description: "I sell products or services",
    icon: "storefront" as const,
  },
  {
    id: "consultant",
    label: "Consultant",
    description: "I provide agri consultancy",
    icon: "briefcase" as const,
  },
  {
    id: "other",
    label: "Other",
    description: "Other roles in agriculture",
    icon: "ellipsis-horizontal" as const,
  },
];

export default function useUserType() {
  const [selected, setSelected] = useState(USER_TYPES[0].id);

  const onContinue = () => {
    // Next step in the reference flow is AUTH-012 Permissions.
    router.push({
      pathname: "/(auth)/permissions",
      params: { userType: selected },
    });
  };

  return { userTypes: USER_TYPES, selected, setSelected, onContinue };
}