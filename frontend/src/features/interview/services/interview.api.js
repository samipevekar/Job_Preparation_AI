import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: true,
});

/**
 * @description service to generate interview report
 */
export const generateInterviewReport = async ({
  jobDescription,
  selfDescription,
  resumeFile,
}) => {
  try {
    const formData = new FormData();
    formData.append("jobDescription", jobDescription);
    formData.append("selfDescription", selfDescription);
    formData.append("resume", resumeFile);

    const response = await api.post("/api/interview", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  } catch (error) {
    console.error("Error generating interview report:", error);
  }
};

/**
 * @description service to get interview report ny id
 */
export const getInterviewReportById = async (interviewId) => {
  try {
    const response = await api.get(`/api/interview/report/${interviewId}`);

    return response.data;
  } catch (error) {
    console.error("Error getting interview report by id:", error);
  }
};

/**
 * @description service to get all interview report
 */
export const getAllInterviewReports = async () => {
  try {
    const response = await api.get(`/api/interview`);

    return response.data;
  } catch (error) {
    console.error("Error getting interview reports:", error);
  }
};

/**
 * @description service to generate resume pdf based on report
 */
export const generateResumePdf = async ({ interviewReportId }) => {
  try {
    const response = await api.post(
      `/api/interview/resume/pdf/${interviewReportId}`,
      {},
      {
        responseType: "blob",
      },
    );

    return response.data
  } catch (error) {
    console.error("Error getting interview reports:", error);
  }
};
