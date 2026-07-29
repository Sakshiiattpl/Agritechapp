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

interface MarketItem {
  crop: string;
  price: string;
  trend: "up" | "down";
  percent: string;
}

interface Props {
  items: MarketItem[];
  onPress?: () => void;
}

export default function MarketOverviewCard({
  items,
  onPress,
}: Props) {
  return (
    <View style={styles.card}>

      <View style={styles.header}>

        <AppText style={styles.title}>
          Today's Market Prices
        </AppText>

        <TouchableOpacity onPress={onPress}>
          <AppText style={styles.viewAll}>
            View All
          </AppText>
        </TouchableOpacity>

      </View>

      {items.slice(0,3).map((item,index)=>{

        const up=item.trend==="up";

        return(

          <View
            key={index}
            style={styles.row}
          >

            <View style={styles.left}>

              <View style={styles.cropIcon}>
                <Ionicons
                  name="leaf"
                  size={18}
                  color={COLORS.primary}
                />
              </View>

              <AppText style={styles.crop}>
                {item.crop}
              </AppText>

            </View>

            <View style={styles.right}>

              <AppText style={styles.price}>
                {item.price}
              </AppText>

              <View
                style={[
                  styles.badge,
                  {
                    backgroundColor:up?"#E8F5E9":"#FDECEC",
                  },
                ]}
              >

                <Ionicons
                  name={up?"trending-up":"trending-down"}
                  size={14}
                  color={up?"#2E7D32":"#D32F2F"}
                />

                <AppText
                  style={[
                    styles.percent,
                    {
                      color:up?"#2E7D32":"#D32F2F",
                    },
                  ]}
                >
                  {item.percent}
                </AppText>

              </View>

            </View>

          </View>

        )

      })}

      <View style={styles.footer}>

        <AppText style={styles.updated}>
          Updated 5 min ago
        </AppText>

        <TouchableOpacity onPress={onPress}>

          <View style={styles.live}>

            <Ionicons
              name="radio"
              size={12}
              color="#4CAF50"
            />

            <AppText style={styles.liveText}>
              Live Market
            </AppText>

          </View>

        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles=StyleSheet.create({

card:{
backgroundColor:"#FFF",
borderRadius:24,
padding:20,
marginBottom:24,

shadowColor:"#000",
shadowOpacity:.06,
shadowRadius:10,
shadowOffset:{width:0,height:5},
elevation:5,
},

header:{
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center",
marginBottom:18,
},

title:{
fontSize:18,
fontWeight:"700",
color:"#1A1A1A",
},

viewAll:{
color:COLORS.primary,
fontWeight:"600",
},

row:{
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center",
paddingVertical:10,
},

left:{
flexDirection:"row",
alignItems:"center",
},

cropIcon:{
width:38,
height:38,
borderRadius:19,
backgroundColor:"#F2F9F2",
justifyContent:"center",
alignItems:"center",
marginRight:12,
},

crop:{
fontSize:15,
fontWeight:"600",
},

right:{
alignItems:"flex-end",
},

price:{
fontWeight:"700",
fontSize:15,
},

badge:{
marginTop:6,
borderRadius:12,
paddingHorizontal:8,
paddingVertical:4,
flexDirection:"row",
alignItems:"center",
},

percent:{
marginLeft:4,
fontSize:11,
fontWeight:"700",
},

footer:{
marginTop:16,
paddingTop:14,
borderTopWidth:1,
borderColor:"#EEF2F5",
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center",
},

updated:{
fontSize:12,
color:"#777",
},

live:{
flexDirection:"row",
alignItems:"center",
},

liveText:{
marginLeft:6,
color:"#4CAF50",
fontWeight:"700",
}

});