export const getNotificationStatusText = (count: number) => {
  if (count === 0) {
    return 'No new notifications';
  }

  const notificationText = count === 1 ? 'notification' : 'notifications';
  return `${count} ${notificationText}`;
};
