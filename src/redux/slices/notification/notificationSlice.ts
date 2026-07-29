import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
}

interface NotificationState {
  items: NotificationItem[];
  unreadCount: number;
}

const initialState: NotificationState = {
  items: [],
  unreadCount: 0,
};

const notificationSlice = createSlice({
  name: "notifications",

  initialState,

  reducers: {
    addNotification(
      state,
      action: PayloadAction<NotificationItem>
    ) {
      state.items.unshift(action.payload);
      state.unreadCount++;
    },

    markAsRead(
      state,
      action: PayloadAction<string>
    ) {
      const item = state.items.find(
        i => i.id === action.payload
      );

      if (item && !item.read) {
        item.read = true;
        state.unreadCount--;
      }
    },

    clearNotifications(state) {
      state.items = [];
      state.unreadCount = 0;
    },
  },
});

export const {
  addNotification,
  markAsRead,
  clearNotifications,
} = notificationSlice.actions;

export default notificationSlice.reducer;