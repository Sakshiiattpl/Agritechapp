import React from "react";

import { View } from "react-native";

import {
  AppCard,
  AppText,
} from "@/components/ui";

export default function SymptomList({
  symptoms,
}: any) {
  return (
    <AppCard>

      {symptoms.map((item:string,index:number)=>(
        <AppText key={index}>
          • {item}
        </AppText>
      ))}

    </AppCard>
  );
}