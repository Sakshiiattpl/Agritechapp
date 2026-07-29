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

export interface Activity {
  id: string;
  title: string;
  subtitle: string;
  time: string;
  icon: any;
  color: string;
}

interface Props {
  items: Activity[];
  onViewAll?: () => void;
}

export default function ActivityTimelineCard({
  items,
  onViewAll,
}: Props) {
  return (
    <View style={styles.card}>

      <View style={styles.header}>
        <AppText style={styles.heading}>
          Recent Activities
        </AppText>

        <TouchableOpacity onPress={onViewAll}>
          <AppText style={styles.viewAll}>
            View All
          </AppText>
        </TouchableOpacity>
      </View>

      {items.map((item, index) => (
        <View key={item.id} style={styles.item}>

          {/* Timeline */}

          <View style={styles.timeline}>

            <View
              style={[
                styles.circle,
                {
                  backgroundColor: item.color,
                },
              ]}
            >
              <Ionicons
                name={item.icon}
                size={14}
                color="#FFF"
              />
            </View>

            {index !== items.length - 1 && (
              <View style={styles.line} />
            )}

          </View>

          {/* Content */}

          <View style={styles.content}>

            <AppText style={styles.title}>
              {item.title}
            </AppText>

            <AppText style={styles.subtitle}>
              {item.subtitle}
            </AppText>

          </View>

          <View style={styles.right}>

            <AppText style={styles.time}>
              {item.time}
            </AppText>

            <Ionicons
              name="chevron-forward"
              size={18}
              color="#BDBDBD"
            />

          </View>

        </View>
      ))}

    </View>
  );
}

const styles = StyleSheet.create({

card:{
backgroundColor:"#FFF",
borderRadius:24,
padding:20,
marginBottom:30,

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
marginBottom:20,
},

heading:{
fontSize:18,
fontWeight:"700",
},

viewAll:{
color:COLORS.primary,
fontWeight:"600",
},

item:{
flexDirection:"row",
},

timeline:{
width:40,
alignItems:"center",
},

circle:{
width:28,
height:28,
borderRadius:14,
justifyContent:"center",
alignItems:"center",
},

line:{
width:2,
flex:1,
backgroundColor:"#E0E0E0",
marginTop:4,
marginBottom:-8,
},

content:{
flex:1,
paddingBottom:22,
},

title:{
fontWeight:"700",
fontSize:15,
},

subtitle:{
marginTop:3,
color:"#666",
fontSize:13,
},

right:{
alignItems:"flex-end",
paddingBottom:22,
},

time:{
fontSize:11,
color:"#999",
marginBottom:8,
}

});