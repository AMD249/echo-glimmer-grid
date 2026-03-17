export const API_BASE_URL = "";

export const API_ENDPOINTS = {
  GET_SKILLS: () => API_BASE_URL + "/api/skills",
  GET_TRAINING-PROGRAMS: () => API_BASE_URL + "/api/training-programs",
  GET_USER_PROGRESS: () => API_BASE_URL + "/api/user/progress",
  POST_USER_PROGRESS_MARK: () => API_BASE_URL + "/api/user/progress/mark",
  POST_USER_ASSESSMENT: () => API_BASE_URL + "/api/user/assessment",
  GET_DAILY-CHALLENGE: () => API_BASE_URL + "/api/daily-challenge",
  POST_USER_BOOKMARKS: () => API_BASE_URL + "/api/user/bookmarks",
  GET_USER_BOOKMARKS: () => API_BASE_URL + "/api/user/bookmarks",
  GET_USER_SCHEDULE: () => API_BASE_URL + "/api/user/schedule",
  POST_USER_SCHEDULE: () => API_BASE_URL + "/api/user/schedule"
};
