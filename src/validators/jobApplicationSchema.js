import Joi from "joi";
import { EMPLOYMENT_TYPES, INTERVIEW_LOCATIONS, JOB_BENEFITS, JOB_SOURCES, JOB_STATUSES, JOB_TYPES, PRIORITIES, WORK_HOURS, WORK_MODES, WORK_SCHEDULES } from "../constents/jobEnums.js";

const jobApplicationSchema = Joi.object({
  employmentType: Joi.string().valid(...EMPLOYMENT_TYPES).required(),
  jobType: Joi.string().valid(...JOB_TYPES).required(),
  companyName: Joi.string().required().trim(),
  position: Joi.string().required().trim(),
  jobLocation: Joi.string().required(),
  workMode: Joi.string().valid(...WORK_MODES).required(),
  workSchedule: Joi.string().valid(...WORK_SCHEDULES).trim(),
  workHours: Joi.string().valid(...WORK_HOURS).trim(),
  jobSalary: Joi.string().trim().allow(""),
  jobBenefits: Joi.array().items(Joi.string().valid(...JOB_BENEFITS)).default([]),
  jobDescription: Joi.string().trim().allow(""),
  jobSource: Joi.string().valid(...JOB_SOURCES).required(),
  jobLink: Joi.string().uri().trim().allow(""),
  appliedDate: Joi.date().iso().required(),
  priority: Joi.string().valid(...PRIORITIES).required(),
  interviewLocation: Joi.string().valid(...INTERVIEW_LOCATIONS).required(),
  interviewDate: Joi.date().iso().allow(""),
  interviewTime: Joi.string().trim().allow(""),
  status: Joi.string().valid(...JOB_STATUSES).required(),
  notes: Joi.string().trim().allow(""),
  contectPersonName: Joi.string().trim().allow(""),
  contectPersonEmail: Joi.string().email().trim().allow(""),
  contectPersonPhone: Joi.string().trim().allow(""),
});

export default jobApplicationSchema;