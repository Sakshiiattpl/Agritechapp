import NotificationApi from "../api/notification.api";

const NotificationService = {
  async getNotifications() {
    const response =
      await NotificationApi.getNotifications();

    return response.data;
  },
};

export default NotificationService;