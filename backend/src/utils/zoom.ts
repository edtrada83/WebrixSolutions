interface ZoomMeetingRequest {
  topic: string;
  startDate: string;
  startTime: string;
}

export const createZoomMeeting = async (payload: ZoomMeetingRequest): Promise<string> => {
  const meetingTime = `${payload.startDate}T${payload.startTime}:00`;
  const zoomLink = `https://zoom.us/j/${Math.floor(1000000000 + Math.random() * 9000000000)}`;
  return zoomLink;
};
