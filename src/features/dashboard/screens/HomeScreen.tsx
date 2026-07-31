import React from "react";

import {
    SafeAreaView,
    StyleSheet,
    View,
} from "react-native";
import {
    AppRefreshContainer,
    AppSkeleton,
    AppText,
} from "@/components/ui";
import {
    HeroHeader,
    QuickAccessRow,
    ServicesGrid,
    AIBanner,

    FarmHealthCard,
    MarketOverviewCard,
    SchemeCard,
    ActivityTimelineCard,

    // Sirf tab import karo jab ye components ban chuke hain
    CategorySlider,
    AIInsightCard,
} from "../components";

import {
    GOVT_SCHEMES,
    QUICK_ACCESS,
    RECENT_ACTIVITIES,
    SERVICES,
} from "../data";

import useDashboard from "../hooks/useDashboard";

export default function HomeScreen() {
    const {
        user,
        weather,
        farmSummary,
        aiSuggestion,
        loading,
        refreshing,
        onRefresh,
    } = useDashboard();

    if (loading && !user) {
        return (
            <SafeAreaView style={styles.container}>
                <AppRefreshContainer
                    refreshing={false}
                    onRefresh={() => { }}
                    contentContainerStyle={styles.content}
                >
                    <AppSkeleton height={60} />
                    <AppSkeleton height={140} style={styles.space} />
                    <AppSkeleton height={90} style={styles.space} />
                    <AppSkeleton height={200} style={styles.space} />
                </AppRefreshContainer>
            </SafeAreaView>
        );

    }

    return (
        <SafeAreaView style={styles.container}>
            <AppRefreshContainer
                refreshing={refreshing}
                onRefresh={onRefresh}
                contentContainerStyle={styles.content}
            >
                {/* Hero */}
                <HeroHeader
                    userName={user?.name ?? ""}
                    location={user?.village ?? ""}
                    unreadNotifications={user?.unreadNotifications ?? 0}
                    weather={weather ?? undefined}
                />

                <CategorySlider />

                <AIInsightCard
                    title="Perfect time to irrigate"
                    message="Soil moisture has dropped below the recommended level. Water your wheat crop within the next 24 hours for optimal growth."
                    actionText="View Details"
                />

                {/* Quick Access */}
              

                {/* AI Recommendation */}
                {aiSuggestion && (
                    <AIBanner suggestion={aiSuggestion} />
                )}

                {/* Farm Summary */}
                <FarmHealthCard
                    crop={farmSummary?.currentCrop ?? "Wheat"}
                    health={92}
                    moisture={68}
                    nitrogen="Good"
                    harvest="18 Days"
                />

                {/* Services */}
                <ServicesGrid items={SERVICES} />

                {/* Market Prices */}
                <MarketOverviewCard
                    items={[
                        {
                            crop: "Wheat",
                            price: "₹2,450/qtl",
                            trend: "up",
                            percent: "+2.5%",
                        },
                        {
                            crop: "Maize",
                            price: "₹2,120/qtl",
                            trend: "down",
                            percent: "-0.8%",
                        },
                        {
                            crop: "Onion",
                            price: "₹1,980/qtl",
                            trend: "up",
                            percent: "+4.2%",
                        },
                    ]}
                />

                {/* Government Schemes */}
                <View style={styles.schemeContainer}>

                    <AppText style={styles.heading}>
                        Government Schemes
                    </AppText>

                    <SchemeCard
                        title="PM Kisan Samman Nidhi"
                        eligibility="Eligible"
                        amount="₹2,000"
                    />

                    <SchemeCard
                        title="Soil Health Card"
                        eligibility="Available"
                        amount="Free"
                    />

                </View>
                {/* Recent Activities */}
                <ActivityTimelineCard
                    items={[
                        {
                            id: "1",
                            title: "Soil Test Completed",
                            subtitle: "Nitrogen level is optimal",
                            time: "2 min ago",
                            icon: "flask",
                            color: "#4CAF50",
                        },  
                        {
                            id: "2",
                            title: "Weather Alert",
                            subtitle: "Light rainfall expected tomorrow",
                            time: "Today",
                            icon: "rainy",
                            color: "#03A9F4",
                        },
                        {
                            id: "3",
                            title: "Crop Advisory",
                            subtitle: "Irrigation recommended",
                            time: "Yesterday",
                            icon: "leaf",
                            color: "#FF9800",
                        },
                    ]}
                />
            </AppRefreshContainer>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#EEF5FB",
    },

    content: {
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 40,
    },

    space: {
        marginTop: 16,
    },

schemeContainer: {
  marginTop: 20,
},

    heading: {
        fontSize: 20,
        fontWeight: "700",
        marginBottom: 18,
        color: "#1A1A1A",
    },
});