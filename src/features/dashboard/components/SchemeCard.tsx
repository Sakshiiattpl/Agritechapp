import React from "react";

import {
  View,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { AppText } from "@/components/ui";

import {
  COLORS,
  SPACING,
  RADIUS,
  FONT_SIZE,
  FONT_WEIGHT,
} from "@/theme/theme";

interface Props {
  title: string;
  amount: string;
  eligibility: string;
  onPress?: () => void;
}

export default function SchemeCard({
  title,
  amount,
  eligibility,
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={styles.card}
      onPress={onPress}
    >
      <View style={styles.top}>

        <View style={styles.icon}>
          <Ionicons
            name="business"
            size={24}
            color="#FFF"
          />
        </View>

        <View style={{ flex: 1 }}>
          <AppText style={styles.title}>
            {title}
          </AppText>

          <View style={styles.status}>
            <Ionicons
              name="checkmark-circle"
              size={14}
              color="#2E7D32"
            />

            <AppText style={styles.statusText}>
              {eligibility}
            </AppText>
          </View>
        </View>

      </View>

      <View style={styles.bottom}>

        <View>
          <AppText style={styles.amountLabel}>
            Benefit
          </AppText>

          <AppText style={styles.amount}>
            {amount}
          </AppText>
        </View>

        <TouchableOpacity style={styles.button}>
          <AppText style={styles.buttonText}>
            Apply
          </AppText>
        </TouchableOpacity>

      </View>

    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({

card:{
backgroundColor:"#FFF",
borderRadius:22,
padding:18,
marginBottom:16,

shadowColor:"#000",
shadowOpacity:.06,
shadowRadius:10,
shadowOffset:{width:0,height:4},

elevation:4,
},

top:{
flexDirection:"row",
},

icon:{
width:52,
height:52,
borderRadius:16,
backgroundColor:"#43A047",
justifyContent:"center",
alignItems:"center",
marginRight:14,
},

title:{
fontSize:16,
fontWeight:"700",
color:"#1A1A1A",
},

status:{
marginTop:6,
flexDirection:"row",
alignItems:"center",
},

statusText:{
marginLeft:5,
fontSize:12,
color:"#2E7D32",
fontWeight:"600",
},

bottom:{
marginTop:18,
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center",
},

amountLabel:{
fontSize:12,
color:"#888",
},

amount:{
marginTop:2,
fontSize:20,
fontWeight:"700",
color:COLORS.primary,
},

button:{
backgroundColor:COLORS.primary,
paddingHorizontal:18,
paddingVertical:10,
borderRadius:14,
},

buttonText:{
color:"#FFF",
fontWeight:"700",
}

});